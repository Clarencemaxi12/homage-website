/**
 * Services – used on the homepage now and the Services page later.
 * Scope must stay exactly as described in CLAUDE.md ("Services (exact scope)").
 * `id` becomes the section anchor on the Services page, e.g. /services/#community-support
 */

export interface Service {
  id: string;
  title: string;
  /** Longer summary for desktop cards. */
  summary: string;
  /** Short summary for compact (mobile) cards. */
  shortSummary: string;
  /** Description of the licensed stock photo to add later. */
  photo: string;
  /** Extra note shown on the card, e.g. for parts that are in development. */
  note?: string;
  status: 'current' | 'in-development';
}

export const services: Service[] = [
  {
    id: 'community-support',
    title: 'Community and social support',
    summary: 'Visit libraries, cafés and shops, join activities you choose and build friendships.',
    shortSummary: 'Libraries, cafés, shopping and activities you choose.',
    photo: 'adults at a library or community group',
    status: 'current',
  },
  {
    id: 'pa-support',
    title: 'One-to-one PA support',
    summary: 'Individual support based on your interests, goals and preferred routine. We do not provide personal care.',
    shortSummary: 'Built around your interests, goals and routine.',
    photo: 'adult and support worker planning an outing',
    status: 'current',
  },
  {
    id: 'independent-living',
    title: 'Independent living skills',
    summary: 'Plan journeys, use public transport, shop, manage everyday spending and build routines.',
    shortSummary: 'Journeys, transport, shopping and everyday spending.',
    photo: 'adult checking a bus timetable',
    status: 'current',
  },
  {
    id: 'preparation-for-work',
    title: 'Preparation for work and volunteering',
    summary: 'Discover your strengths, practise timekeeping and teamwork, and build confidence with practical tasks.',
    shortSummary: 'Strengths, timekeeping, teamwork and practical tasks.',
    photo: 'adults sorting and packing items',
    note: 'Planned work activities and partnerships with local employers are in development.',
    status: 'current',
  },
  {
    id: 'daytime-learning-programme',
    title: 'Daytime learning programme',
    summary:
      'A planned programme combining practical learning, social activities and preparation for work. The venue, timetable and start date are not confirmed yet.',
    shortSummary: 'Venue, timetable and start date not yet confirmed.',
    photo: '',
    status: 'in-development',
  },
];
