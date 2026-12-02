/**
 * Homage Inclusive Services – business details.
 *
 * This is the ONLY place business details live. Every page and component
 * reads from here, so a change made here updates the whole site.
 *
 * Unconfirmed values are written as square-bracket placeholders, e.g. '[PHONE]'.
 * Placeholders are shown with a yellow highlight in the site and are never
 * turned into links. To confirm a value, replace the placeholder with the
 * real text, e.g. phone: '01268 000000'.
 *
 * LAUNCH CHECKLIST (before connecting the real domain / going live):
 *  1. Replace every [PLACEHOLDER] in this file and in src/pages/privacy.astro,
 *     and add the photos (src/data/photos.ts + src/assets/photos/CREDITS.md).
 *  2. Run scripts/check.ps1 and scripts/launch-check.ps1 – both must pass.
 *  3. Test the enquiry form on a Netlify deploy (a real submission arrives).
 *  4. In Netlify, set SITE_INDEXABLE=true for the Production context ONLY.
 *     Until then every page is noindex and robots.txt blocks everything.
 *     See "Indexing switch" in CLAUDE.md.
 *  5. After the next production deploy, check /robots.txt shows the sitemap
 *     and a page's source has no "noindex, nofollow" tag.
 */

export const site = {
  /** Trading name – use this in all visible copy except the legal details. */
  name: 'Homage Inclusive Services',
  shortName: 'HIS',
  /** Wordmark shown in the header: two lines. */
  wordmark: { line1: 'Homage Inclusive', line2: 'Services' },

  /**
   * Legal details (confirmed). Shown ONLY in the footer legal line and the
   * Contact page "Business details"; the privacy policy uses legalName and
   * companyNumber. The registered office is NOT our public location – never use
   * it in headings, maps, structured data or contact cards.
   */
  legalName: 'Homage Inclusive Services Limited',
  companyNumber: '17426825',
  registeredIn: 'England and Wales',
  registeredOffice: '44 Waverley Crescent, Wickford, SS11 7LW',

  /** Contact details */
  phone: '[PHONE]',
  email: '[EMAIL]',
  contactHours: '[CONTACT HOURS]',
  /** How quickly we reply to enquiries, e.g. '2 working days'. */
  responseTime: '[X working days]',

  /**
   * Show the enquiry form (Netlify Forms) on the Enquiries page.
   * Set to false to hide it; the page then asks people to call or email,
   * showing only contact details that are confirmed (not placeholders).
   */
  enquiryFormEnabled: true,

  /** Location – public location only. Never add a private address. */
  location: 'Wickford, Essex',
  areasServed: ['Wickford', 'Basildon', 'Billericay'],
  areaSummary: 'Wickford, Basildon, Billericay and nearby areas',

  /** Who we support */
  audience: 'adults aged 18+',

  /** Web */
  domain: 'homageinclusiveservices.co.uk',
  url: 'https://homageinclusiveservices.co.uk',

  /**
   * Social media links. Leave the list empty until real accounts exist –
   * nothing is shown while it is empty.
   * Example: { label: 'Facebook', url: 'https://www.facebook.com/...' }
   */
  social: [] as { label: string; url: string }[],

  /** Founder – wording of professional background still to be confirmed. */
  founder: {
    name: 'Honorie Anang',
    role: 'Founder and Managing Director',
    yearsExperience: '[X years’]',
    background: '[registered nurse – wording to confirm]',
  },

  /** Our values – short name (used for chips) and one plain-English sentence. */
  values: [
    { name: 'Dignity', description: 'We treat every person as an adult, with care, privacy and dignity.' },
    { name: 'Choice', description: 'You decide what you would like to do, and we support your choices.' },
    { name: 'Inclusion', description: 'Everyone should be able to take part in their local community.' },
    { name: 'Respect', description: 'We listen to you and respect your views and the way you like to live.' },
    {
      name: 'Your strengths',
      description: 'We recognise what you are good at and what interests you, and build on it.',
    },
  ],

  /** How support is paid for – not yet confirmed. Do not invent prices or funding routes. */
  fundingInfo: '[HOW SUPPORT IS PAID FOR – to be confirmed]',

  photoDisclaimer: 'Photos are illustrative and do not show people who use our services.',

  /** Privacy notice details (/privacy/) – all to be confirmed. */
  privacy: {
    icoNumber: '[ICO REGISTRATION NUMBER – to be confirmed]',
    whoHasAccess: '[WHO HAS ACCESS – e.g. named roles]',
    emailProvider: '[EMAIL PROVIDER]',
    retentionPeriod: '[RETENTION PERIOD]',
    lastUpdated: '[DATE]',
  },

  /** Accessibility statement (/accessibility/). */
  accessibility: {
    lastReviewed: '[DATE]',
  },
} as const;

/* ------------------------------------------------------------------ */
/* Placeholder helpers                                                 */
/* ------------------------------------------------------------------ */

/**
 * True if the value is missing or still contains a [SQUARE BRACKET] placeholder.
 * Components use this to decide whether to show a highlighted placeholder
 * or a real link.
 */
export function isPlaceholder(value: string | null | undefined): boolean {
  if (value == null || value.trim() === '') return true;
  return /\[[^\]]*\]/.test(value);
}

/**
 * A `tel:` link for the phone number, or `null` if the number is still a
 * placeholder. Converts a UK number such as "01268 123 456" to "+441268123456".
 */
export function phoneHref(phone: string = site.phone): string | null {
  if (isPlaceholder(phone)) return null;
  let digits = phone.replace(/[^\d+]/g, '');
  if (digits.startsWith('0')) digits = '+44' + digits.slice(1);
  return `tel:${digits}`;
}

/**
 * Splits text into plain parts and [PLACEHOLDER] parts, so components can
 * highlight placeholders inside longer copy (e.g. FAQ answers).
 */
export function splitPlaceholders(text: string): { text: string; placeholder: boolean }[] {
  return text
    .split(/(\[[^\]]*\])/)
    .filter((part) => part !== '')
    .map((part) => ({ text: part, placeholder: /^\[[^\]]*\]$/.test(part) }));
}

/** A `mailto:` link for the email address, or `null` if it is still a placeholder. */
export function emailHref(email: string = site.email): string | null {
  if (isPlaceholder(email)) return null;
  return `mailto:${email.trim()}`;
}
