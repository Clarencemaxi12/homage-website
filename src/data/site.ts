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
 *     and add the founder photo (src/data/photos.ts + src/assets/photos/CREDITS.md).
 *     Still to confirm (December 2026): email,
 *     accessibility "last reviewed" date, founder photo.
 *     Confirmed from the Statement of Purpose (December 2026): phone, mobile,
 *     office hours, area, founder background, values, funding routes,
 *     complaints procedure.
 *  CQC: we plan to apply to the CQC to provide personal care but have NOT
 *     applied. Do not list personal care as a service or imply registration.
 *     Update cqcStatement only when the position actually changes.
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
  /** Main number: header, CTAs, footer and every contact list. */
  phone: '07977 710009',
  /** Second number: shown on the Contact page only. */
  mobile: '07944 877011',
  /**
   * No general business email yet (Dec 2026): leave empty and the site shows no
   * general enquiries email; people use the enquiry form, phone or post instead. When an inbox
   * exists, set it here and add it back to the pages that list contact details.
   */
  email: '',
  /**
   * Data protection contact, as on the ICO registration (ZC321209).
   * Confirmed working by Jed, 22 Dec 2026. Shown on the privacy policy only.
   */
  dataProtectionEmail: 'gerry@homageinclusiveservices.co.uk',
  contactHours: 'Monday to Friday, 9am to 5pm',
  /** How quickly we reply to enquiries, e.g. '2 working days'. */
  responseTime: '2 working days',

  /**
   * Show the enquiry form (Netlify Forms) on the Enquiries page.
   * Set to false to hide it; the page then asks people to call or email,
   * showing only contact details that are confirmed (not placeholders).
   */
  enquiryFormEnabled: true,

  /** Location – public location only. Never add a private address. */
  location: 'South Essex',
  areasServed: ['Wickford', 'Basildon', 'Billericay'],
  areaSummary: 'Wickford, Basildon, Billericay and surrounding areas of South Essex',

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

  /**
   * Founder (confirmed from the Statement of Purpose, December 2026).
   * Homepage shows `summary`; the About page shows everything.
   * Never imply that HIS provides nursing. Do not name a diagnosis for her
   * family member, and do not name any other people for now.
   */
  founder: {
    name: 'Honorie Anang',
    role: 'Founder and Director',
    summary:
      'Honorie is a Registered General Nurse with a 23-year nursing career in the NHS, including caring for people in their own homes as a district nurse. She is also a parent of a young adult with additional needs.',
    career: [
      { years: '2003 to 2008', role: 'Registered Nurse, Stroke Unit, Broomfield Hospital' },
      {
        years: '2008 to 2010',
        role: 'District and Community Nurse, South West Essex NHS Trust – caring for people in their own homes',
      },
      {
        years: '2010 to 2024',
        role: 'Respiratory and Pulmonary Rehabilitation Nurse, North East London NHS Foundation Trust',
      },
    ],
    privatePractice:
      'For about 13 years, Honorie also ran a private community rehabilitation and maintenance programme.',
    qualifications: [
      'Diploma in Nursing',
      'BSc in Stroke Management and Rehabilitation',
      'Level 6 in Management of Respiratory Conditions, COPD and Long-term Conditions',
      'Level 4 in Exercise Training in Respiratory Conditions',
      'Mentorship in Nursing',
    ],
    recentTraining: [
      'Safeguarding',
      'Deprivation of Liberty Safeguards',
      'Autism awareness',
      'Epilepsy awareness',
      'Positive Behaviour Support',
    ],
    family: 'Honorie is also a parent of a young adult with additional needs.',
  },

  /**
   * Our values (from the Statement of Purpose) – short name (used for chips)
   * and one plain-English sentence.
   */
  values: [
    {
      name: 'Respect and dignity',
      description: 'You are the expert in your own life. We treat you as an equal, with respect and dignity.',
    },
    {
      name: 'Choice and control',
      description: 'You decide how, when and by whom you are supported.',
    },
    {
      name: 'Inclusion',
      description: 'We focus on what you can do, and support you to be part of your community.',
    },
    {
      name: 'Safety without unnecessary restriction',
      description:
        'We help you stay safe in the least restrictive way, and support you to take positive risks and try new things.',
    },
    {
      name: 'Openness and honesty',
      description: 'We are open about what we do, honest when things go wrong, and we learn from our mistakes.',
    },
  ],

  /** How support is paid for (confirmed). Never add prices. */
  fundingInfo:
    'Support may be funded by Essex County Council, the NHS (including Personal Health Budgets), Direct Payments, or privately by you or your family.',
  fundingCharges: 'We will explain any charges in writing before your support starts.',

  /**
   * Regulated care. We plan to apply to the CQC but have NOT applied. Shown on
   * About and Our services. Never list personal care as a service, never
   * describe us as a domiciliary care agency, never imply CQC registration.
   */
  cqcStatement:
    'We plan to apply to the Care Quality Commission (CQC) to provide personal care at home. We do not provide personal care at present.',

  photoDisclaimer:
    'Apart from the photo of our founder, photos are illustrative and do not show people who use our services.',

  /** Privacy notice details (/privacy/). */
  privacy: {
    icoNumber: 'ZC321209',
    whoHasAccess: 'our Director and our service manager',
    retentionPeriod: '12 months, or 6 months for job enquiries',
    lastUpdated: '22 December 2026',
  },

  /** Accessibility statement (/accessibility/). */
  accessibility: {
    lastReviewed: '15 December 2026',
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
