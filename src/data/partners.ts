/**
 * The three partners and co-founders, shown co-equally. Order is alphabetical
 * by last name so the layout never suggests rank.
 *
 * Partners to confirm: bios, photos and LinkedIn addresses. Photos are left
 * out until Ben supplies real ones (no AI images, no stock).
 */
export interface Partner {
  name: string;
  role: string;
  owns: { label: string; href: string }[];
  bio: string;
  linkedin?: string;
  photo?: string;
  photoAlt?: string;
  status: 'draft' | 'confirmed';
}

export const partners: Partner[] = [
  {
    name: 'Ben Childers',
    role: 'Partner and co-founder',
    owns: [
      { label: 'Mission Dividend', href: '/services/mission-dividend' },
      { label: 'Product, Service and Innovation Development', href: '/services/product-service-innovation' },
      { label: 'Change Management', href: '/services/change-management' },
    ],
    bio: 'Ben has spent his career building new things inside mission-driven organizations and helping the people around them come along. He describes the firm as a human design shop, meaning people design rather than graphic design, and that is the thread through everything he leads: Mission Dividend, new product and service development, and change management. He speaks and writes often on what organizations should do with the time AI gives back.',
    linkedin: 'https://www.linkedin.com/in/benchilders/',
    status: 'draft',
  },
  {
    name: 'Eric Rubin',
    role: 'Partner and co-founder',
    owns: [
      { label: 'Mission Dividend (co-lead)', href: '/services/mission-dividend' },
      { label: 'Change Management (co-lead)', href: '/services/change-management' },
    ],
    bio: 'Eric co-leads Mission Dividend and Change Management, bringing a facilitator’s patience to the moments when a team has to decide what to do with new capacity and how to carry a change through. He has led inside social impact organizations himself, so he understands the budgets, the boards and the politics that come with real change, and he designs the workshops and guardrails that let teams celebrate short-term wins while the bigger shift takes hold.',
    linkedin: 'https://www.linkedin.com/in/ericrubin/',
    status: 'draft',
  },
  {
    name: 'Maan Sacdalan',
    role: 'Partner and co-founder',
    owns: [
      { label: 'Go-to-Market', href: '/services/go-to-market' },
      { label: 'Fractional Leadership', href: '/services/fractional-leadership' },
    ],
    bio: 'Maan leads Go-to-Market and Fractional Leadership. His specialty is account-based marketing: getting clear on exactly who an organization needs to reach, what to say to them and then doing the work of reaching them, from the first outreach plan to a full launch. He has stepped into growth, innovation and operations roles inside nonprofits and agencies, which is why the fractional work sits with him too.',
    linkedin: 'https://www.linkedin.com/in/maansacdalan/',
    status: 'draft',
  },
];
