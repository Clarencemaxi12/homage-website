<#
.SYNOPSIS
  Launch safety check: fails if any built page still shows unfinished content.

.DESCRIPTION
  Run this before connecting the real domain. It must pass first.

  1. Runs `npm run build` (unless -SkipBuild).
  2. Reads every .html page in dist/ and looks at the text a visitor sees
     (scripts, styles and HTML tags are removed first, so code such as
     JSON arrays does not count). It FAILS if a page contains:
       - a [SQUARE-BRACKET PLACEHOLDER], e.g. [PHONE]
       - the words "to be confirmed"
       - a "Photo to be added" box (a photo slot with no photo yet)
       - "In development" as a label that is NOT styled as the badge
         (class="badge"). Lower-case sentences such as "... are in
         development." are normal copy and are allowed.
  3. Lists each page and the text found, then exits 1 (fail) or 0 (pass).

  Read-only: writes nothing except what `npm run build` writes to dist/.

  This file is deliberately plain ASCII: Windows PowerShell 5.1 misreads
  UTF-8 scripts without a BOM.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts/launch-check.ps1
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts/launch-check.ps1 -SkipBuild
#>
param(
  [switch]$SkipBuild
)

$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $PSScriptRoot
$dist = Join-Path $root 'dist'
$utf8 = New-Object System.Text.UTF8Encoding $false

Push-Location $root
try {
  if (-not $SkipBuild) {
    Write-Host '== Building the site (npm run build)' -ForegroundColor Cyan
    & npm.cmd run build
    if ($LASTEXITCODE -ne 0) { Write-Host 'FAIL  Build failed' -ForegroundColor Red; exit 1 }
  }
  if (-not (Test-Path $dist)) { Write-Host 'FAIL  dist/ not found - run without -SkipBuild' -ForegroundColor Red; exit 1 }

  Write-Host ''
  Write-Host '== Launch check: unfinished content in built pages' -ForegroundColor Cyan

  $opts = [System.Text.RegularExpressions.RegexOptions]::Singleline -bor [System.Text.RegularExpressions.RegexOptions]::IgnoreCase
  $pages = Get-ChildItem $dist -Recurse -Filter *.html | Where-Object { $_.FullName -notmatch '\\__check\\' } | Sort-Object FullName
  $failedPages = 0
  $totalFindings = 0

  foreach ($file in $pages) {
    $rel = '/' + ($file.FullName.Substring($dist.Length + 1) -replace '\\', '/')
    $rel = $rel -replace 'index\.html$', ''
    $html = [System.IO.File]::ReadAllText($file.FullName, $utf8)

    # Remove scripts, styles and comments, so only page content is checked.
    $content = [regex]::Replace($html, '<script\b.*?</script>', ' ', $opts)
    $content = [regex]::Replace($content, '<style\b.*?</style>', ' ', $opts)
    $content = [regex]::Replace($content, '<!--.*?-->', ' ', $opts)

    # Visible text: drop tags, decode entities such as &amp;, collapse spaces.
    $text = [regex]::Replace($content, '<[^>]+>', ' ')
    $text = [System.Net.WebUtility]::HtmlDecode($text)
    $text = [regex]::Replace($text, '\s+', ' ')

    $findings = New-Object System.Collections.Generic.List[string]

    foreach ($m in [regex]::Matches($text, '\[[^\[\]]{1,100}\]')) {
      $findings.Add("Placeholder: $($m.Value)")
    }
    foreach ($m in [regex]::Matches($text, '.{0,40}to be confirmed.{0,20}', 'IgnoreCase')) {
      $findings.Add("'to be confirmed': ...$($m.Value.Trim())...")
    }
    foreach ($m in [regex]::Matches($text, 'Photo to be added: ?.{0,60}')) {
      $findings.Add("Missing photo: $($m.Value.Trim())")
    }

    # "In development" labels: take out the ones correctly shown as a badge
    # (an element with class "badge" containing just that text), then flag any
    # "In development" (capital I, case-sensitive) that is left.
    $noBadges = [regex]::Replace($content, '<([a-z0-9]+)[^>]*class="[^"]*\bbadge\b[^"]*"[^>]*>\s*In development\s*</\1>', ' ')
    $rest = [regex]::Replace($noBadges, '<[^>]+>', ' ')
    $rest = [regex]::Replace([System.Net.WebUtility]::HtmlDecode($rest), '\s+', ' ')
    foreach ($m in [regex]::Matches($rest, '.{0,40}\bIn development\b.{0,40}')) {
      $findings.Add("'In development' without badge styling: ...$($m.Value.Trim())...")
    }

    # Report each distinct finding once per page, with a count.
    $grouped = $findings | Group-Object | Sort-Object Name
    if ($grouped) {
      $failedPages++
      Write-Host ''
      Write-Host "  FAIL  $rel" -ForegroundColor Red
      foreach ($g in $grouped) {
        $count = $(if ($g.Count -gt 1) { " (x$($g.Count))" } else { '' })
        Write-Host "        - $($g.Name)$count"
        $totalFindings += $g.Count
      }
    } else {
      Write-Host "  PASS  $rel" -ForegroundColor Green
    }
  }
} finally {
  Pop-Location
}

Write-Host ''
if ($failedPages -eq 0) {
  Write-Host "LAUNCH CHECK PASSED ($($pages.Count) pages)" -ForegroundColor Green
  exit 0
} else {
  Write-Host "LAUNCH CHECK FAILED: $totalFindings item(s) on $failedPages of $($pages.Count) pages" -ForegroundColor Red
  exit 1
}
