# Homage Inclusive Services (HIS) – website project rules

Claude Code reads this file at the start of every session. These rules apply to every task in this project.

## Who I'm working with
- The owner is new to web development but technically literate (MSc Cyber Security). Explain what you changed in plain English, briefly.
- Work in small, clearly scoped steps. After each task: summarise the files changed and explain how to preview them.
- Never delete or overwrite working files without explaining the consequence and asking first.
- Do not run `git push`, deploy, or change Netlify/DNS settings unless explicitly asked.
- British English throughout (organise, colour, programme, enquiry).

## Maintainers and computers
- The site is maintained by Clarence (Windows) and the assistant manager, Jed (macOS).
- `scripts/check.ps1` and `scripts/launch-check.ps1` are Windows-only (PowerShell + Edge). On macOS, do not run them: instead run `npm run build` and review pages at `localhost:4321`, and ask Clarence to run the launch check before launch.
- The rule about not editing files with PowerShell Get-Content/Set-Content applies on Windows.
- Both maintainers: run `git pull` before starting and push when finished. (Claude still runs `git push` only when explicitly asked – see above.)
- The repository is public: never add passwords, keys, tokens or private records.

## Technology
- Astro, static output only (no SSR adapter). Plain CSS (no Tailwind, no UI frameworks). Minimal client-side JavaScript – only for the mobile menu, FAQ accordion (prefer native `<details>`) and form enhancements.
- Hosted on Netlify (free plan). Enquiry forms use **Netlify Forms** (`data-netlify="true"`, honeypot field, hidden `form-name` input). No API keys, secrets or credentials in the code, ever.
- Netlify free plan: 300 credits/month, each production deploy costs 15 credits. Don't suggest frequent deploys; preview locally with `npm run dev`.
- Keep dependencies to the minimum. Ask before adding any npm package.
- On Windows, never edit files via PowerShell Get-Content/Set-Content; use the Edit tool.
- Never modify scripts/check.ps1 without first showing me the change and getting my approval.

## Project structure (keep it like this)
- `src/data/site.ts` – the ONLY place for business details: company name, legal name, company number, phone, email, contact hours, area, domain, social links. Every page/component reads from here.
- `src/components/` – Header, Footer, Button, ServiceCard, Steps, FAQ, CTA band, etc.
- `src/layouts/BaseLayout.astro` – `<head>` (title, meta description, canonical, Open Graph), skip link, header, footer.
- `src/pages/` – index, about, services, enquiries, work-with-us, contact, privacy (includes a Cookies section at `/privacy/#cookies`), accessibility (accessibility statement), complaints-and-safeguarding (linked from the footer and Contact page), 404.
- `src/styles/global.css` – design tokens as CSS custom properties + base styles.
- `public/` – favicon, images, robots.txt.
- `design-reference/` – approved homepage concept (desktop + mobile). Reference only; not part of the build.
- `brand/` – original logo files.

## Placeholders – IMPORTANT
- Unconfirmed details are placeholders in `src/data/site.ts`, written in square brackets, e.g. `[PHONE]`, `[EMAIL]`, `[COMPANY NUMBER]`, `[CONTACT HOURS]`, `[X working days]`.
- Render placeholders visibly (yellow highlight `.placeholder`) so they are easy to spot in preview.
- A placeholder must NEVER produce a broken link (no `tel:[PHONE]`). If a value is still a placeholder, render it as text, not a link.
- Pre-launch (December 2026) – still to confirm: email, enquiry reply time, privacy notice details (ICO number, who has access, email provider, retention period, date), accessibility "last reviewed" date, founder photo. `scripts/launch-check.ps1` lists every one that remains.
- Use the trading name "Homage Inclusive Services" in visible copy. The legal name, company number, place of registration and registered office come from `site.ts` and appear only in the legal details (see "Business details").

## Content and compliance rules (non-negotiable)
- Audience: adults aged **18 and over**. Use "18+" consistently in copy, FAQs and meta descriptions.
- Describe the current (non-regulated) services as **independent living support, community enabling (1:1 or 2:1), health support and preparation for work and volunteering** (see "Services (exact scope)"). State clearly that HIS does **not** provide personal care.
- **Regulated care / CQC (from the Statement of Purpose, December 2026):** HIS plans to apply to the CQC to provide personal care (domiciliary care) but has **NOT applied yet**. Do NOT list personal care as a service, do NOT describe HIS as a "domiciliary care agency", and never imply CQC registration or ratings. About and Our services must show this exact line (`site.cqcStatement`): "We plan to apply to the Care Quality Commission (CQC) to provide personal care at home. We do not provide personal care at present." Change it only when the owner confirms the position has changed.
- Do NOT advertise: personal care, domiciliary care, nursing care, clinical procedures or treatment, accommodation, services for under-18s.
- Do NOT claim CQC registration or ratings.
- Do NOT invent: testimonials, business partners, commissioner endorsements, prices, company registration details, statistics, awards.
- Do NOT publish private addresses. Public location is "Wickford, Essex" only. The only exception is the registered office, which appears in the legal details only (see "Business details").
- The **post-college vocational training and supported employment hub** (formerly "daytime learning programme"), practical work activities (sorting, counting, labelling, packing, assembling) and employer/community partnerships are **in development**: always labelled as such. No venue, timetable or start date.
- Preparation for work and the hub: never promise jobs, qualifications, placements or paid work.
- Honorie Anang (Founder and Director): Registered General Nurse, 23-year NHS nursing career, qualifications and training as set out in `site.founder` (confirmed from the SOP). She is a parent of a young adult with additional needs – never name a diagnosis. Never imply HIS provides nursing. Name no other people on the site for now.
- Funding: Essex County Council, the NHS (including Personal Health Budgets), Direct Payments, or privately. Charges explained in writing before support starts. Never publish prices.
- Testimonials section: build only when genuine testimonials are supplied.
- Speak directly and respectfully to adults using the service ("What would you like to do?", "We can talk about what support would work for you."). Adults are active participants with choices – never childish tone or imagery.
- Enquiry form fields ONLY: name, preferred contact details, enquiry type, short message. Include a note asking visitors not to send confidential medical information or care records.
- Never show a "message sent" confirmation unless the form is actually connected and tested. No buttons or links that do nothing.
- Photos: licensed stock only (Unsplash/Pexels), adults 18+, never presented as real staff or service users. Footer note: "Photos are illustrative and do not show people who use our services."

## Business details (confirmed)
- Trading name: Homage Inclusive Services (HIS)
- Legal name: Homage Inclusive Services Limited
- Company number: 17426825, registered in England and Wales
- Registered office: 44 Waverley Crescent, Wickford, SS11 7LW
- Where legal details appear: the legal name, company number, place of registration and registered office are shown ONLY in the footer legal line and the Contact page "Business details" (labelled "Registered office"). The privacy policy uses the legal name and company number (no address). Everywhere else use "Homage Inclusive Services" and "Based in Wickford, Essex". Never put the registered office in headings, maps, structured data or contact cards.
- Domain: homageinclusiveservices.co.uk
- Phone (main – header, CTAs, footer): 07977 710009. Mobile (Contact page only): 07944 877011. Both are real `tel:` links.
- Office hours: Monday to Friday, 9am to 5pm
- Email: NOT confirmed – stays the `[EMAIL]` placeholder (highlighted text, never a `mailto:` link)
- Based in Wickford, Essex; serving Wickford, Basildon, Billericay and surrounding areas of South Essex
- Supports adults 18+ with learning disabilities, autistic adults and adults with other support needs, with a focus on young adults moving from school or college into adult life
- Values (SOP): Respect and dignity; Choice and control; Inclusion; Safety without unnecessary restriction; Openness and honesty
- Complaints (SOP): tell us; formal complaint acknowledged within 2 working days, update within 10, full written response within 20; Director review within 20 working days; then the Local Government and Social Care Ombudsman. Raising a concern never affects support.

## Services (exact scope – from the Statement of Purpose)
1. Independent living support – cooking, shopping, budgeting, laundry, household routines, learning new skills. No personal care.
2. Community enabling, 1:1 or 2:1 – clubs, leisure, gyms, volunteering, college, social activities, travel training.
3. Health support – help to attend appointments and use health action plans, hospital passports and annual health checks. No nursing care or clinical procedures.
4. Preparation for work and volunteering – interests and strengths, timekeeping, following instructions, working with others, practical tasks. (Planned activities and partnerships: in development.)
5. Post-college vocational training and supported employment hub – IN DEVELOPMENT: practical workshop and enterprise skills, employability coaching, in-work job coaching.
- What we do not provide: personal care (see the CQC rule), nursing care or clinical procedures, accommodation, services for under-18s.
- How we work: assessment and a written support plan agreed with the person; small, consistent teams; communication that works for each person, including easy read, pictures and Makaton; plans reviewed at 6 weeks, 6 months and at least yearly.

## Audiences and routes
Adults; families and carers; social workers and referral professionals; schools and colleges (transition); local employers and community organisations. Each gets a clear route to the right enquiry.

## Design system (approved concept: see design-reference/)
Colours (WCAG-checked against white):
- `--green-700: #01533F` primary (headings, buttons, header) – 9.1:1
- `--green-900: #013B2D` footer background
- `--mint-50: #EEF6F4` hero/CTA panels; `--grey-50: #F5F8F7` alternate sections; `--border: #DCE7E4`
- `--turquoise: #27BFAC` DECORATIVE ONLY (icons, borders, step circles) – 2.3:1, never text on white
- `--link: #13786C` links – 5.3:1
- `--gold: #E5A801` accent only (borders, small highlights) – never text on white
- `--placeholder-bg: #FDF3D6`, `--placeholder-text: #5C4300`
- `--text: #1F2A2E`, `--text-muted: #3D4A4D`
Typography: Lexend (headings, 600–700) and Nunito Sans (body, 400/600/700). Self-host via `@fontsource` packages or Google Fonts – ask which. Body 18px desktop / 17px mobile, line-height 1.6.
Shapes: pill buttons (border-radius 999px), cards radius 16px, soft organic photo corners (e.g. 200px 24px 200px 24px on hero image). No gradients, no emoji, no cartoon illustrations, no unnecessary animation; respect `prefers-reduced-motion`.
Header: icon-only logo (`brand/his-icon.png`) + text wordmark "Homage Inclusive / SERVICES". Primary header button "Talk to us about support".

## Homepage (approved structure)
1. Utility bar (green): area served + phone + email
2. Header + nav: Home, About us, Our services, Enquiries & referrals, Work with us, Contact; CTA button
3. Hero: H1 "Practical support for adult life, work and community." Primary button "Talk to us about support" → enquiries; secondary "Explore our services" → services
4. "How can we help you today?" – 4 audience route cards
5. Our services – 4 current service cards + "In development" vocational training and supported employment hub card
6. "What happens after you get in touch" – 4 steps, full-width green band
7. Meet our founder – Honorie Anang + values chips
8. Common questions (FAQ) – accessible accordion
9. CTA band
10. Footer – links, contact, legal line (registered name, company number, England & Wales, registered office), privacy/cookies/accessibility links, photo disclaimer

## Accessibility (WCAG 2.2 AA)
Semantic HTML, one H1 per page, skip link, visible focus styles, keyboard-operable menu and accordions, `aria-expanded` on toggles, labelled form fields with clear error messages, alt text on meaningful images (empty alt on decorative), touch targets ≥ 44px, 4.5:1 text contrast, works at 320px wide and 200% zoom.

## SEO and technical
Unique `<title>` and meta description per page, canonical URLs on https://homageinclusiveservices.co.uk, Open Graph tags, `@astrojs/sitemap`, robots.txt, custom 404, favicon from `brand/his-icon.png`. No third-party trackers or cookies unless agreed (then add a consent banner).

## Indexing switch
- Search engines may index the site ONLY when the environment variable `SITE_INDEXABLE` is exactly `true` at build time. Unset, or any other value, means NOT indexable – this is the default.
- Not indexable: every page gets `<meta name="robots" content="noindex, nofollow">`, `robots.txt` is `User-agent: *` / `Disallow: /`, and `dist/_headers` adds `X-Robots-Tag: noindex, nofollow` to every response.
- Indexable: normal `robots.txt` with the sitemap link; no site-wide noindex (pages such as 404 and the enquiry thank-you page stay noindex individually).
- Where it lives: `astro.config.mjs` (env schema + `_headers` step), `src/data/indexing.ts`, `src/layouts/BaseLayout.astro`, `src/pages/robots.txt.ts`. There is no `public/robots.txt`.
- On Netlify, set `SITE_INDEXABLE=true` in the UI (Site configuration → Environment variables) for the **Production** context ONLY, and only after launch sign-off and a passing `scripts/launch-check.ps1`. Never set it for Deploy Previews or branch deploys, so they stay noindex. Never put it in `netlify.toml`.

## Netlify
- `netlify.toml`: build `npm run build`, publish `dist`, `NODE_VERSION` = local Node major version, basic security headers (nosniff, Referrer-Policy, X-Frame-Options DENY, Permissions-Policy).
- Follow-up: add a Content-Security-Policy (not yet added – needs testing so it doesn't break Netlify Forms or inline scripts).
