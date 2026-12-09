/**
 * Frequently asked questions.
 * Answers must stay within CLAUDE.md. Where we have no confirmed answer, use a
 * [SQUARE BRACKET] placeholder – it is highlighted automatically.
 * Each answer is a list of paragraphs.
 */
import { site } from './site';

export interface Faq {
  question: string;
  answer: string[];
}

export const homepageFaqs: Faq[] = [
  {
    question: `Who is ${site.name} for?`,
    answer: [
      'We support adults aged 18+ with learning disabilities, autistic adults and adults with other support needs.',
      'We have a particular focus on young adults moving on from school or college into adult life.',
    ],
  },
  {
    question: 'Do you provide personal care?',
    answer: [
      'Not at present. We provide support with independent living, community life, health appointments and getting ready for work. We do not provide personal care, nursing care or clinical procedures.',
      site.cqcStatement,
    ],
  },
  {
    question: 'Which areas do you cover?',
    answer: [
      `We are based in ${site.location} and support adults in ${site.areaSummary}.`,
      'If you are not sure whether we cover your area, please get in touch and ask.',
    ],
  },
  {
    question: 'How is support paid for?',
    answer: [site.fundingInfo, site.fundingCharges, 'We are happy to talk this through with you when you get in touch.'],
  },
];
