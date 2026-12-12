/**
 * Site-wide settings. Copy lives in src/content and src/data; this file holds
 * the things that are configuration rather than content.
 */
export const site = {
  name: 'Stratovation Partners',
  shortName: 'Stratovation',
  url: 'https://www.stratovation.digital',
  tagline: 'A human design shop for social impact organizations',
  description:
    'Stratovation Partners helps nonprofits and the agencies that serve them turn the time AI frees up into real innovation: new products, services and ways of working, built side by side with your team.',
  email: 'hello@stratovation.digital', // Partners to confirm
  linkedin: 'https://www.linkedin.com/company/stratovation-partners/', // Partners to confirm
  coolScaryUrl: 'https://coolslashscary.ai',
  locale: 'en_US',
};

export const nav = [
  { label: 'Services', href: '/services' },
  { label: 'Ideas and events', href: '/ideas-and-events' },
  { label: 'Cool/Scary AI', href: site.coolScaryUrl, external: true },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const primaryCta = {
  label: 'Take the readiness test',
  href: '/readiness-test',
};

export const hubspot = {
  portalId: import.meta.env.PUBLIC_HUBSPOT_PORTAL_ID ?? '',
  forms: {
    contact: import.meta.env.PUBLIC_HUBSPOT_FORM_CONTACT ?? '',
    newsletter: import.meta.env.PUBLIC_HUBSPOT_FORM_NEWSLETTER ?? '',
    readiness: import.meta.env.PUBLIC_HUBSPOT_FORM_READINESS ?? '',
  },
};

export const analytics = {
  scriptUrl: import.meta.env.PUBLIC_ANALYTICS_SCRIPT_URL ?? '',
  domain: import.meta.env.PUBLIC_ANALYTICS_DOMAIN ?? '',
};
