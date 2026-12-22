/**
 * Photo slots – every photo on the site is listed here.
 *
 * To add a photo:
 *  1. Put the image file in src/assets/photos/ (JPG, PNG, WebP or AVIF),
 *     using the file name given below.
 *  2. Set `file` to that file name and write the `alt` text: a short
 *     description of what the photo shows, for people who can't see it.
 *  3. Fill in the slot's row in src/assets/photos/CREDITS.md.
 *
 * While `file` is empty, a labelled "Photo to be added" box is shown instead.
 * The build stops with an error if a file is set but missing, or if it has no alt text.
 *
 * Rules (CLAUDE.md): licensed stock only (Unsplash/Pexels), adults 18+, never
 * presented as real staff or people who use our services. The founder photo is
 * the only exception: it must be a real photo of Honorie, supplied by her.
 */

export interface PhotoSlot {
  /** File name in src/assets/photos/, e.g. 'home-hero.jpg'. Empty = not added yet. */
  file: string;
  /** Alt text. Required once `file` is set. */
  alt: string;
  /** What the photo should show (used for the placeholder label and CREDITS.md). */
  shows: string;
  /** Where the photo appears. */
  pages: string;
  /**
   * Optional focal point when the photo is cropped to fit its box (CSS
   * object-position), e.g. '70% 50%' keeps the right-hand side in view.
   * Default: centre.
   */
  position?: string;
}

export const photos = {
  'home-hero': {
    file: 'home-hero.jpg',
    alt: 'Two young adults chatting at a small table outside a café, the man facing the camera smiling.',
    shows: 'two adults chatting and laughing in a local café, one choosing from the menu',
    pages: 'Homepage – hero',
  },
  'service-community': {
    file: 'service-community.jpg',
    alt: 'Two young adults sitting side by side in a library, smiling as they look through a book together.',
    shows: 'adults at a library or community group',
    pages: 'Homepage – services card; Our services – Community enabling',
  },
  'service-pa-support': {
    file: 'service-pa-support.jpg',
    alt: 'A young woman in glasses and an older woman sitting together at a sunny café table, planning something on a laptop over coffee.',
    position: '70% 50%',
    shows: 'adult and support worker planning an outing',
    pages: 'Homepage – services card; Our services – Independent living support',
  },
  'service-independent-living': {
    file: 'service-independent-living.jpg',
    alt: 'A smiling young man in a camel coat checks his phone at a tram stop, with a tram waiting behind him.',
    shows: 'adult checking a bus timetable',
    pages: 'Not currently used (replaced on Health support, December 2026). File kept in case it is needed later.',
  },
  'service-health-support': {
    file: 'service-health-support.jpg',
    alt: 'Two young women sitting side by side at a café table with iced coffees, smiling as they look at a phone together.',
    position: '65% 50%',
    shows: 'two adults, side by side as equals, looking at a letter, calendar or phone together',
    pages: 'Homepage – services card; Our services – Health support',
  },
  'service-work-preparation': {
    file: 'service-work-preparation.jpg',
    alt: 'Two adults sorting donated clothes and food into clear plastic tubs at a long table by large windows.',
    shows: 'adults sorting and packing items',
    pages: 'Homepage – services card; Our services – Preparation for work and volunteering',
  },
  'service-daytime-programme': {
    file: 'service-daytime-programme.jpg',
    alt: 'Three young adults at a craft table in an art studio, two leaning in with smiles to see a decorative piece the third has made.',
    shows: 'adults taking part in a group learning activity (illustrative only)',
    pages: 'Our services – Post-college vocational training and supported employment hub (in development)',
  },
  'about-who': {
    file: 'about-who.jpg',
    alt: 'Two young men making their way along a sunny riverside path, one walking and one using a wheelchair.',
    shows: 'young adult and support worker walking through a town centre',
    pages: 'About us – Who we support',
  },
  founder: {
    // Temporary photo supplied by Jed for Honorie (22 Dec 2026); to be replaced
    // with a new smiling photo. Do not edit or retouch her face or expression.
    file: 'founder.jpg',
    alt: 'Portrait of Honorie Anang, founder of Homage Inclusive Services, wearing a green jacket over a red top.',
    shows: 'professional photo of Honorie Anang',
    pages: 'Homepage – Meet our founder; About us – founder section',
  },
} satisfies Record<string, PhotoSlot>;

export type PhotoSlotId = keyof typeof photos;
