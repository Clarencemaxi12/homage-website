/**
 * Services – used on the homepage, About page and Services page.
 * Scope must stay exactly as described in CLAUDE.md ("Services (exact scope)"),
 * which follows the Statement of Purpose (December 2026).
 * Lists use only the examples given there – don't add new activities here
 * without checking them against the brief.
 * `id` is the section anchor on the Services page, e.g. /services/#community
 *
 * Photo slots keep their original names (see src/data/photos.ts for where
 * each one is used now).
 */

import type { PhotoSlotId } from './photos';

export interface Service {
  id: string;
  title: string;
  /** Card summary (homepage, desktop). */
  summary: string;
  /** Short card summary (homepage, phones). */
  shortSummary: string;
  /** Photo slot in src/data/photos.ts (file, alt text and description live there). */
  photo: PhotoSlotId;
  /** Extra note on the homepage card, e.g. for parts that are in development. */
  note?: string;
  status: 'current' | 'in-development';

  /* ----- Services page ----- */
  /** Opening paragraph. */
  intro: string;
  /** Heading for the `includes` list. Default: "What this can include". */
  includesHeading?: string;
  /** "What this can include" list. */
  includes?: string[];
  /** Short scope statement shown prominently, e.g. "This does not include personal care." */
  scopeNote?: string;
  /** A clearly labelled "In development" sub-panel inside a current service. */
  developing?: {
    heading: string;
    intro: string;
    items: string[];
    outro?: string;
  };
  /** Important limits, shown after the lists. */
  caveat?: string;
  /** "What would you like to do?"-style prompt before the enquiry link. */
  prompt: string;
}

export const services: Service[] = [
  {
    id: 'independent-living',
    title: 'Independent living support',
    summary: 'Cooking, shopping, budgeting, laundry and household routines – and learning new skills at your own pace.',
    shortSummary: 'Cooking, shopping, budgeting and everyday routines.',
    photo: 'service-pa-support',
    status: 'current',
    intro:
      'Practical support with everyday life at home, learned and practised at your own pace, so you can do more of the things you want to do for yourself.',
    scopeNote: 'This is support with everyday skills. It does not include personal care.',
    includes: [
      'Cooking',
      'Shopping',
      'Budgeting',
      'Laundry',
      'Household routines',
      'Learning new skills',
    ],
    prompt: 'Is there something you would like to learn to do for yourself?',
  },
  {
    id: 'community',
    title: 'Community enabling',
    summary: 'One-to-one or two-to-one support to go to clubs, leisure, the gym, college, volunteering and social activities.',
    shortSummary: 'Clubs, leisure, college and travel training, 1:1 or 2:1.',
    photo: 'service-community',
    status: 'current',
    intro:
      'Support to get out into your community, do things you enjoy and spend time with other people. Support can be one to one (1:1) or with two workers (2:1), depending on what you need.',
    includes: [
      'Clubs',
      'Leisure activities',
      'Going to the gym',
      'Volunteering',
      'Going to college',
      'Social activities',
      'Travel training',
    ],
    prompt: 'What would you like to do in your community?',
  },
  {
    id: 'health-support',
    title: 'Health support',
    summary: 'Help to get to health appointments and to use your health action plan, hospital passport and annual health check.',
    shortSummary: 'Appointments, health action plans and hospital passports.',
    photo: 'service-health-support',
    status: 'current',
    intro:
      'Support to look after your health in the way you choose – getting to appointments and using the plans and documents that help health services understand you.',
    scopeNote: 'We support you to attend appointments. We do not provide nursing care or clinical procedures.',
    includes: [
      'Getting to and from health appointments',
      'Using your health action plan',
      'Using your hospital passport',
      'Getting ready for your annual health check',
    ],
    prompt: 'Would you like support with health appointments?',
  },
  {
    id: 'work-preparation',
    title: 'Preparation for work and volunteering',
    summary: 'Discover your strengths, practise timekeeping and teamwork, and build confidence with practical tasks.',
    shortSummary: 'Strengths, timekeeping, teamwork and practical tasks.',
    photo: 'service-work-preparation',
    note: 'Planned work activities and partnerships with local employers are in development.',
    status: 'current',
    intro:
      'Getting ready for the world of work or volunteering, starting with what you are interested in and what you are good at.',
    includes: [
      'Exploring your interests and strengths',
      'Timekeeping',
      'Following instructions',
      'Working with others',
      'Practical tasks',
    ],
    developing: {
      heading: 'Planned activities and partnerships',
      intro: 'We are developing practical work activities, such as:',
      items: ['Sorting', 'Counting', 'Labelling', 'Packing', 'Assembling simple items'],
      outro:
        'We are also exploring possible partnerships with local employers and community organisations for workplace visits, work tasters and volunteering. None of these are in place yet.',
    },
    caveat: 'We cannot promise jobs, qualifications, placements or paid work.',
    prompt: 'Interested in getting ready for work or volunteering?',
  },
  {
    id: 'vocational-hub',
    title: 'Post-college vocational training and supported employment hub',
    summary:
      'A planned hub for young adults leaving college: practical workshop and enterprise skills, employability coaching and in-work job coaching. Not open yet.',
    shortSummary: 'Workshop skills and job coaching. Not open yet.',
    photo: 'service-daytime-programme',
    status: 'in-development',
    intro:
      'We are developing a hub for young adults leaving college, to support them towards work, volunteering or an active, independent life.',
    includesHeading: 'What we are planning',
    includes: [
      'Practical workshop and enterprise skills',
      'Employability coaching',
      'In-work job coaching',
    ],
    caveat:
      'The venue, timetable and start date are not confirmed yet. We cannot promise jobs, qualifications, placements or paid work.',
    prompt: 'Would you like to hear more as plans develop?',
  },
];

/** "What we do not provide" – Services page and About page. Shown with site.cqcStatement. */
export const notProvided: string[] = [
  'Personal care',
  'Nursing care or clinical procedures',
  'Accommodation',
  'Services for people under 18',
];

/** "How we work" – Services page. */
export const howWeWork: { title: string; text: string }[] = [
  {
    title: 'A plan agreed with you',
    text: 'We start with an assessment – a conversation about you, what you would like to do and the support you need. Together we write a support plan that you agree with.',
  },
  {
    title: 'People you know',
    text: 'You are supported by a small, consistent team, so you get to know the people who support you.',
  },
  {
    title: 'Communication that works for you',
    text: 'We communicate in the way that works best for you, including easy read, pictures and Makaton.',
  },
  {
    title: 'Regular reviews',
    text: 'We review your plan with you after 6 weeks, after 6 months and at least once a year.',
  },
];
