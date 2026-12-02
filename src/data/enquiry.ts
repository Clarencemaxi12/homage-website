/**
 * Enquiry types offered in the enquiry form (src/components/EnquiryForm.astro).
 * Changing these changes the options people choose from, and the values
 * Netlify stores with each submission.
 */
export const enquiryTypes = [
  'Support for myself',
  'Support for someone I care for',
  'Professional referral',
  'School or college transition',
  'Employer or community partnership',
  'Working for Homage Inclusive Services',
  'Something else',
] as const;

export type EnquiryType = (typeof enquiryTypes)[number];
