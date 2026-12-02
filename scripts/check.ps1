<#
.SYNOPSIS
  Build the site, take screenshots and run read-only quality checks.

.DESCRIPTION
  1. Runs `npm run build` (unless -SkipBuild).
  2. Starts `astro preview` on -Port if nothing is listening there yet
     (and stops it again at the end if this script started it).
  3. Takes headless Microsoft Edge screenshots of each page at 1440, 1024,
     390 and 320 px wide into -OutDir (unless -SkipScreenshots).
  4. Runs read-only checks on the built pages and source files:
     - exactly one <h1> per page
     - <title>, meta description and canonical URL present, correct and unique
     - no tel:/mailto: links made from [PLACEHOLDERS], no empty href="#" links
     - no garbled (mis-encoded) characters in src/ or the built pages
     - no byte-order marks (BOMs) in src/ or config files
     - every link to a #anchor resolves to an element on the target page

  Writes ONLY to dist/ (a temporary helper page in dist/__check/, removed at
  the end) and to -OutDir. Never edits project source files.

  This file is deliberately plain ASCII: Windows PowerShell 5.1 misreads
  UTF-8 scripts without a BOM.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts/check.ps1
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts/check.ps1 -Pages /,/about/ -OutDir C:\temp\shots
#>
param(
  [string[]]$Pages = @('/', '/about/', '/services/'),
  [string]$OutDir = (Join-Path $env:TEMP 'homage-website-checks'),
  [int]$Port = 4329,
  [switch]$SkipBuild,
  [switch]$SkipScreenshots
)

# With -File, "-Pages /,/about/" arrives as one string: split it into a list.
$Pages = @($Pages | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })

# 'Continue', not 'Stop': in Windows PowerShell 5.1, harmless messages that
# Edge/npm write to stderr would otherwise abort the script. Failures are
# counted explicitly below instead.
$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $PSScriptRoot
$dist = Join-Path $root 'dist'
$siteUrl = 'https://homageinclusiveservices.co.uk'
$utf8 = New-Object System.Text.UTF8Encoding $false

$script:failures = 0
function Write-Pass($msg) { Write-Host "  PASS  $msg" -ForegroundColor Green }
function Write-Fail($msg) { Write-Host "  FAIL  $msg" -ForegroundColor Red; $script:failures++ }
function Write-Info($msg) { Write-Host "  INFO  $msg" -ForegroundColor Yellow }
function Write-Step($msg) { Write-Host ''; Write-Host "== $msg" -ForegroundColor Cyan }

function Get-PageFile([string]$page) {
  $clean = $page.Trim('/')
  if ($clean -eq '') { return Join-Path $dist 'index.html' }
  return Join-Path $dist (Join-Path $clean 'index.html')
}

function Get-PageSlug([string]$page) {
  $clean = $page.Trim('/')
  if ($clean -eq '') { return 'home' }
  return ($clean -replace '[^a-zA-Z0-9-]', '-')
}

function Read-Utf8([string]$path) { return [System.IO.File]::ReadAllText($path, $utf8) }

# Node may listen on IPv6 (::1) or IPv4 (127.0.0.1) for "localhost", so try both.
function Test-PortOpen([int]$p) {
  foreach ($address in '127.0.0.1', '::1') {
    $ip = [System.Net.IPAddress]::Parse($address)
    $client = New-Object System.Net.Sockets.TcpClient($ip.AddressFamily)
    try {
      $async = $client.BeginConnect($ip, $p, $null, $null)
      if ($async.AsyncWaitHandle.WaitOne(500)) { $client.EndConnect($async); return $true }
    } catch { } finally { $client.Close() }
  }
  return $false
}

# ---------------------------------------------------------------------------
# 1. Build
# ---------------------------------------------------------------------------
Push-Location $root
try {
  if (-not $SkipBuild) {
    Write-Step 'Building the site (npm run build)'
    & npm.cmd run build
    if ($LASTEXITCODE -ne 0) { Write-Fail 'Build failed'; exit 1 }
    Write-Pass 'Build completed'
  }

  if (-not (Test-Path $dist)) { Write-Fail 'dist/ not found - run without -SkipBuild'; exit 1 }

  # -------------------------------------------------------------------------
  # 2. Preview server + 3. Screenshots
  # -------------------------------------------------------------------------
  $serverProcess = $null
  if (-not $SkipScreenshots) {
    Write-Step "Screenshots into $OutDir"
    New-Item -ItemType Directory -Force $OutDir | Out-Null

    if (Test-PortOpen $Port) {
      Write-Info "Preview server already running on port $Port"
    } else {
      $serverProcess = Start-Process -FilePath 'npx.cmd' -ArgumentList @('astro', 'preview', '--port', "$Port") `
        -WorkingDirectory $root -WindowStyle Hidden -PassThru
      $waited = 0
      while (-not (Test-PortOpen $Port) -and $waited -lt 30) { Start-Sleep -Seconds 1; $waited++ }
      if (-not (Test-PortOpen $Port)) { Write-Fail "Preview server did not start on port $Port"; exit 1 }
      Write-Info "Started preview server on port $Port"
    }

    $edge = Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'
    if (-not (Test-Path $edge)) { $edge = Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe' }

    if (-not (Test-Path $edge)) {
      Write-Info 'Microsoft Edge not found - screenshots skipped'
    } else {
      # Helper page: loads the real page in an iframe of an exact width, because
      # headless Edge has a minimum window width (narrow screenshots need this).
      $helperDir = Join-Path $dist '__check'
      New-Item -ItemType Directory -Force $helperDir | Out-Null
      $helper = @'
<!doctype html>
<html><body style="margin:0;background:#888">
<script>
  var p = new URLSearchParams(location.search);
  var f = document.createElement('iframe');
  f.style.cssText = 'display:block;border:0;background:#fff;width:' + p.get('w') + 'px;height:' + p.get('h') + 'px';
  f.src = p.get('page') || '/';
  document.body.appendChild(f);
</script>
</body></html>
'@
      [System.IO.File]::WriteAllText((Join-Path $helperDir 'frame.html'), $helper, $utf8)

      $sizes = @(
        @{ w = 1440; h = 7000 },
        @{ w = 1024; h = 8000 },
        @{ w = 390;  h = 12500 },
        @{ w = 320;  h = 14000 }
      )
      $profileDir = Join-Path $OutDir 'edge-profile'

      foreach ($page in $Pages) {
        foreach ($size in $sizes) {
          $file = Join-Path $OutDir ("{0}-{1}.png" -f (Get-PageSlug $page), $size.w)
          $win = [Math]::Max($size.w, 600)
          $url = "http://localhost:$Port/__check/frame.html?page=$([uri]::EscapeDataString($page))&w=$($size.w)&h=$($size.h)"
          & $edge --headless=new --disable-gpu --hide-scrollbars "--user-data-dir=$profileDir" `
            --virtual-time-budget=6000 "--window-size=$win,$($size.h)" "--screenshot=$file" $url 2>$null | Out-Null
          if (Test-Path $file) { Write-Pass "Screenshot $file" } else { Write-Fail "Screenshot not created: $file" }
        }
      }

      Remove-Item -Recurse -Force $helperDir
    }
  }

  # -------------------------------------------------------------------------
  # 4. Read-only checks
  # -------------------------------------------------------------------------
  Write-Step 'Page checks'

  # Garbled-character patterns, built from character codes so this file stays ASCII:
  # "A-tilde", "a-circumflex + euro sign", "a-circumflex + dagger", "A-circumflex".
  $garbled = '{0}|{1}{2}|{1}{3}|{4}' -f [char]0x00C3, [char]0x00E2, [char]0x20AC, [char]0x2020, [char]0x00C2

  $titles = @{}
  $descriptions = @{}
  $pageHtml = @{}

  foreach ($page in $Pages) {
    $path = Get-PageFile $page
    Write-Host ''
    Write-Host "  $page" -ForegroundColor White
    if (-not (Test-Path $path)) { Write-Fail "$page - not built ($path missing)"; continue }
    $html = Read-Utf8 $path
    $pageHtml[$page] = $html

    $h1 = ([regex]::Matches($html, '<h1[\s>]')).Count
    if ($h1 -eq 1) { Write-Pass 'One <h1>' } else { Write-Fail "$h1 <h1> elements (expected 1)" }

    $title = ([regex]'<title>(.*?)</title>').Match($html).Groups[1].Value
    if ($title) {
      Write-Pass "Title: $title ($($title.Length) chars)"
      if ($title.Length -gt 80) { Write-Info 'Title is long; search results may cut it off' }
      if ($titles.ContainsKey($title)) { Write-Fail "Title duplicates $($titles[$title])" } else { $titles[$title] = $page }
    } else { Write-Fail 'Missing <title>' }

    $desc = ([regex]'<meta name="description" content="(.*?)"').Match($html).Groups[1].Value
    if ($desc) {
      Write-Pass "Description ($($desc.Length) chars)"
      if ($desc.Length -gt 170) { Write-Info 'Description is long; search results may cut it off' }
      if ($descriptions.ContainsKey($desc)) { Write-Fail "Description duplicates $($descriptions[$desc])" } else { $descriptions[$desc] = $page }
    } else { Write-Fail 'Missing meta description' }

    $canonical = ([regex]'<link rel="canonical" href="(.*?)"').Match($html).Groups[1].Value
    $expected = $siteUrl + $page
    if ($canonical -eq $expected) { Write-Pass "Canonical: $canonical" } else { Write-Fail "Canonical is '$canonical' (expected '$expected')" }

    $badContact = [regex]::Matches($html, 'href="((?:tel|mailto):[^"]*)"') |
      Where-Object { $_.Groups[1].Value -match '\[|%5B|\]|%5D' -or $_.Groups[1].Value -match '^(tel|mailto):$' }
    if ($badContact) { Write-Fail ('Placeholder contact links: ' + (($badContact | ForEach-Object { $_.Groups[1].Value }) -join ', ')) }
    else { Write-Pass 'No tel:/mailto: links made from placeholders' }

    $empty = ([regex]::Matches($html, 'href="#"')).Count
    if ($empty -eq 0) { Write-Pass 'No empty href="#" links' } else { Write-Fail "$empty empty href=`"#`" links" }

    if ($html -match $garbled) { Write-Fail 'Garbled characters in built page' } else { Write-Pass 'No garbled characters' }
  }

  # --- Anchor links -------------------------------------------------------
  Write-Step 'Anchor links'
  $idCache = @{}
  function Get-PageIds([string]$targetPage) {
    if (-not $idCache.ContainsKey($targetPage)) {
      $f = Get-PageFile $targetPage
      if (Test-Path $f) {
        $ids = [regex]::Matches((Read-Utf8 $f), '\sid="([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
        $idCache[$targetPage] = @($ids)
      } else { $idCache[$targetPage] = $null }
    }
    return $idCache[$targetPage]
  }

  $notBuilt = @{}
  foreach ($page in $pageHtml.Keys) {
    $links = [regex]::Matches($pageHtml[$page], 'href="(/[^"#]*)?#([^"]+)"') |
      ForEach-Object { @{ target = $(if ($_.Groups[1].Success -and $_.Groups[1].Value) { $_.Groups[1].Value } else { $page }); id = $_.Groups[2].Value } }
    $seen = @{}
    foreach ($link in $links) {
      $key = "$($link.target)#$($link.id)"
      if ($seen.ContainsKey($key)) { continue }
      $seen[$key] = $true
      $ids = Get-PageIds $link.target
      if ($null -eq $ids) { $notBuilt[$link.target] = $true; continue }
      if ($ids -contains $link.id) { Write-Pass "$page -> $key" } else { Write-Fail "$page -> $key (anchor not found)" }
    }
  }
  foreach ($t in $notBuilt.Keys) { Write-Info "Links to $t not checked: page not built yet" }

  # --- Source files -------------------------------------------------------
  Write-Step 'Source files'
  $sourceFiles = @(Get-ChildItem (Join-Path $root 'src') -Recurse -File | Where-Object { $_.Extension -notin '.jpg','.jpeg','.png','.webp','.avif','.gif','.ico' })
  foreach ($name in 'CLAUDE.md', 'astro.config.mjs', 'package.json', 'tsconfig.json') {
    $p = Join-Path $root $name
    if (Test-Path $p) { $sourceFiles += Get-Item $p }
  }

  $bomFiles = @()
  $garbledFiles = @()
  foreach ($file in $sourceFiles) {
    $bytes = [System.IO.File]::ReadAllBytes($file.FullName)
    if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
      $bomFiles += $file.FullName.Substring($root.Length + 1)
    }
    if ((Read-Utf8 $file.FullName) -match $garbled) { $garbledFiles += $file.FullName.Substring($root.Length + 1) }
  }
  if ($bomFiles.Count -eq 0) { Write-Pass "No byte-order marks ($($sourceFiles.Count) files)" } else { Write-Fail ('Byte-order mark in: ' + ($bomFiles -join ', ')) }
  if ($garbledFiles.Count -eq 0) { Write-Pass 'No garbled characters in source files' } else { Write-Fail ('Garbled characters in: ' + ($garbledFiles -join ', ')) }

} finally {
  if ($serverProcess) {
    # Stop the preview server this script started (npx and its child node process).
    & taskkill.exe /PID $serverProcess.Id /T /F 2>$null | Out-Null
    Write-Info 'Stopped the preview server started by this script'
  }
  Pop-Location
}

# ---------------------------------------------------------------------------
Write-Host ''
if ($script:failures -eq 0) {
  Write-Host 'ALL CHECKS PASSED' -ForegroundColor Green
  exit 0
} else {
  Write-Host "$($script:failures) CHECK(S) FAILED" -ForegroundColor Red
  exit 1
}
