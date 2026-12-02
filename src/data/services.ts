/**
 * Services – used on the homepage, About page and Services page.
 * Scope must stay exactly as described in CLAUDE.md ("Services (exact scope)").
 * Lists use only the examples given in CLAUDE.md – don't add new activities here
 * without checking them against the brief.
 * `id` is the section anchor on the Services page, e.g. /services/#community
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
  /** "What this can include" list. */
  includes?: string[];
  /** Short scope statement shown prominently, e.g. "We do not provide personal care." */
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
    id: 'community',
    title: 'Community and social support',
    summary: 'Visit libraries, cafés and shops, join activities you choose and build friendships.',
    shortSummary: 'Libraries, cafés, shopping and activities you choose.',
    photo: 'service-community',
    status: 'current',
    intro:
      'Getting out into your local area, doing things you enjoy and spending time with other people. We support you to take part in community life in the way you choose.',
    includes: [
      'Taking part in local activities',
      'Visiting libraries and cafés',
      'Going shopping',
      'Activities you choose, based on what you enjoy',
      'Making social connections',
      'Building your confidence',
    ],
    prompt: 'What would you like to do in your community?',
  },
  {
    id: 'pa-support',
    title: 'One-to-one PA support',
    summary: 'Individual support based on your interests, goals and preferred routine. We do not provide personal care.',
    shortSummary: 'Built around your interests, goals and routine.',
    photo: 'service-pa-support',
    status: 'current',
    intro:
      'Support from a personal assistant (PA), one to one. It is based on your interests, your goals and your routine – so it looks different for each person.',
    scopeNote: 'We do not provide personal care.',
    includes: [
      'Planning outings',
      'Practising familiar journeys',
      'Taking part in community activities',
      'Practising everyday skills',
    ],
    prompt: 'What would you like your one-to-one support to help with?',
  },
  {
    id: 'independent-living',
    title: 'Independent living skills',
    summary: 'Plan journeys, use public transport, shop, manage everyday spending and build routines.',
    shortSummary: 'Journeys, transport, shopping and everyday spending.',
    photo: 'service-independent-living',
    status: 'current',
    intro:
      'Practical skills for everyday life, learned and practised at your own pace, so you can do more of the things you want to do for yourself.',
    includes: [
      'Planning journeys',
      'Using public transport',
      'Writing shopping lists',
      'Managing everyday spending',
      'Communicating your choices',
      'Building routines that work for you',
    ],
    prompt: 'Is there something you would like to learn to do for yourself?',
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
    id: 'daytime-programme',
    title: 'Daytime learning programme',
    summary:
      'A planned programme combining practical learning, social activities and preparation for work. The venue, timetable and start date are not confirmed yet.',
    shortSummary: 'Venue, timetable and start date not yet confirmed.',
    photo: 'service-daytime-programme',
    status: 'in-development',
    intro:
      'We are developing a daytime programme combining practical learning, social activities and preparation for work.',
    caveat: 'The venue, timetable and start date are not confirmed yet.',
    prompt: 'Would you like to hear more as plans develop?',
  },
];
