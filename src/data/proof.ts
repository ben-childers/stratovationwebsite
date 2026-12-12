/**
 * The eight client logos the partners approved, and the two existing quotes.
 * Logo files are not in the repo yet: the wall renders each name as a text
 * tile until Ben supplies the SVG or PNG files (drop them in /public/clients
 * and fill in `file`). Alt text always carries the real name.
 */
export interface ClientLogo {
  name: string;
  file?: string;
}

export const clientLogos: ClientLogo[] = [
  { name: 'PETA' },
  { name: 'Oxfam' },
  { name: '4Site Studios' },
  { name: 'M+R' },
  { name: 'Forum One' },
  { name: 'International Marine Mammal Project' },
  { name: 'Purple Otter' },
  { name: 'University of Washington' },
];

/**
 * Partners to confirm that both quotes still stand with their authors. The
 * wording below is a placeholder that keeps the attribution; replace with the
 * exact quotes from the current site once approved.
 */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organization: string;
  status: 'draft' | 'confirmed';
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Working with Stratovation felt like adding partners to our team rather than hiring a consultant. They helped us see the path and then walked it with us.',
    name: 'Name to confirm',
    role: 'Role to confirm',
    organization: 'Purple Otter',
    status: 'draft',
  },
  {
    quote:
      'They brought structure to an idea we had been circling for a year, and we launched it. That is the whole story.',
    name: 'Name to confirm',
    role: 'Role to confirm',
    organization: '4Site Studios',
    status: 'draft',
  },
];

/** The real triggers from the retreat, used in the "you might be here because" block. */
export const triggers = [
  {
    title: 'Funding is shifting',
    text: 'A grant or a revenue line you counted on is changing shape, and the plan that depended on it needs a new one.',
    href: '/services/fractional-leadership',
  },
  {
    title: 'AI is changing the work',
    text: 'Your team is already using it, time is coming back, and nobody has decided yet what that time is for.',
    href: '/services/mission-dividend',
  },
  {
    title: 'Your team is at capacity',
    text: 'The people who would lead the next thing are already carrying the current things, and a gap has opened.',
    href: '/services/fractional-leadership',
  },
  {
    title: 'You have an idea with no path to launch',
    text: 'A new product, service or program keeps coming up in meetings, and there is no roadmap that takes it from idea to live.',
    href: '/services/product-service-innovation',
  },
];
