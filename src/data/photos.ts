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
}

export const photos = {
  'home-hero': {
    file: '',
    alt: '',
    shows: 'two adults chatting and laughing in a local café, one choosing from the menu',
    pages: 'Homepage – hero',
  },
  'service-community': {
    file: '',
    alt: '',
    shows: 'adults at a library or community group',
    pages: 'Homepage – services card; Our services – Community and social support',
  },
  'service-pa-support': {
    file: '',
    alt: '',
    shows: 'adult and support worker planning an outing',
    pages: 'Homepage – services card; Our services – One-to-one PA support',
  },
  'service-independent-living': {
    file: '',
    alt: '',
    shows: 'adult checking a bus timetable',
    pages: 'Homepage – services card; Our services – Independent living skills',
  },
  'service-work-preparation': {
    file: '',
    alt: '',
    shows: 'adults sorting and packing items',
    pages: 'Homepage – services card; Our services – Preparation for work and volunteering',
  },
  'service-daytime-programme': {
    file: '',
    alt: '',
    shows: 'adults taking part in a group learning activity (illustrative only)',
    pages: 'Our services – Daytime learning programme (in development)',
  },
  'about-who': {
    file: '',
    alt: '',
    shows: 'young adult and support worker walking through a town centre',
    pages: 'About us – Who we support',
  },
  founder: {
    file: '',
    alt: '',
    shows: 'professional photo of Honorie Anang (to be supplied)',
    pages: 'Homepage – Meet our founder; About us – founder section',
  },
} satisfies Record<string, PhotoSlot>;

export type PhotoSlotId = keyof typeof photos;
