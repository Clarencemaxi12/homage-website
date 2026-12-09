/** Site navigation – used by the Header and Footer. */

export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/about/' },
  { label: 'Our services', href: '/services/' },
  { label: 'Enquiries & referrals', href: '/enquiries/' },
  { label: 'Work with us', href: '/work-with-us/' },
  { label: 'Contact', href: '/contact/' },
];

/** Primary call to action, shown in the header and elsewhere. */
export const primaryCta: NavLink = {
  label: 'Talk to us about support',
  href: '/enquiries/',
};

export const footerExplore: NavLink[] = [
  { label: 'About us', href: '/about/' },
  { label: 'Our services', href: '/services/' },
  { label: 'Enquiries & referrals', href: '/enquiries/' },
  { label: 'Work with us', href: '/work-with-us/' },
];

export const footerInformation: NavLink[] = [
  { label: 'Privacy policy', href: '/privacy/' },
  { label: 'Cookies', href: '/privacy/#cookies' },
  { label: 'Accessibility', href: '/accessibility/' },
  { label: 'Complaints and safeguarding', href: '/complaints-and-safeguarding/' },
  { label: 'Common questions', href: '/#common-questions' },
];
