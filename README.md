# Stratovation Partners website

The corporate site for [stratovation.digital](https://www.stratovation.digital), rebuilt as a static site. Built with [Astro](https://astro.build), kept in GitHub, published with Netlify, with forms feeding HubSpot.

## Working on the site

```bash
npm install
npm run dev        # local server at http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
npm run a11y       # axe-core check of every built page (run build first)
```

Node 22 or newer.

## Where things live

| What | Where |
| --- | --- |
| Service pages (copy and structure) | `src/content/services/*.md` |
| Ideas and events cards | `src/content/ideas/*.md` |
| Partners, client logos, quotes, home page triggers | `src/data/*.ts` |
| Readiness test questions, scoring and result bands | `src/data/readiness.ts` |
| Site name, nav, email, LinkedIn, HubSpot and analytics settings | `src/config.ts` and `.env` |
| Brand tokens, type, bento grid, buttons, forms | `src/styles/global.css` |
| Pages | `src/pages/` |
| Reusable blocks (header, footer, tiles, forms) | `src/components/` |
| Fonts (self-hosted Urbanist Black and Red Hat Display) | `public/fonts/` |
| Logos | `public/logos/` |
| Netlify build settings, headers and 301 redirects | `netlify.toml` |

Copy changes to a service never touch layout: edit the Markdown file's front matter (headline, promise, entry offer, path, who it's for, and so on) and the body below it. Set `status: confirmed` once the partners have signed off, which removes the draft banner from that page.

## Connecting HubSpot

The contact form, the email signup and the readiness test post to the [HubSpot Forms API](https://developers.hubspot.com/docs/api/marketing/forms). Until the IDs are set, the forms render and show a plain "not connected yet" notice instead of sending.

1. In HubSpot, create three forms under Marketing > Forms. Suggested names: *Website contact*, *Website newsletter*, *Readiness test*.
2. Add these fields to each (create the custom contact properties first under Settings > Properties):

   | Form | Fields |
   | --- | --- |
   | Contact | `firstname`, `lastname`, `email`, `company`, `service_interest` (single-line text), `message`, `form_source`, `source_page` |
   | Newsletter | `email`, `signup_source` |
   | Readiness test | `email`, `firstname`, `company`, `readiness_followup`, `readiness_score` (number), `readiness_band`, `readiness_capacity`, `readiness_direction`, `readiness_guardrails`, `readiness_habits` (numbers), `readiness_first_move`, `readiness_answers`, `form_source` |

   `service_interest` carries which service or entry offer a lead came from, so a workflow can route it to the right owner.
3. Copy `.env.example` to `.env` locally, or set the same variables in Netlify under Site configuration > Environment variables, and paste the portal ID and the three form GUIDs.
4. Optional: add the HubSpot tracking code if the partners want visits recorded against contacts, and name it in the privacy policy.

## Deploying

Connect the repository to Netlify. `netlify.toml` already sets the build command, publish directory, Node version, caching headers and the 301 redirects from the old HubSpot paths. Every pull request gets a deploy preview. Point the `stratovation.digital` DNS at Netlify only once the new site is approved, and leave the email records alone.

## Content still to confirm

Everything marked with a red "Draft" note on the site, and everything with `status: draft` in content or data files, is waiting on the partners: the Mission Dividend use cases and story, client stories, the two quotes, the readiness test questions and scoring, which events are public, the community name, partner bios, photos and LinkedIn links, and the client logo files. Client logos render as text tiles until files are dropped into `public/clients/` and named in `src/data/proof.ts`.

No AI-generated images are used anywhere on the site, and none should be added. Use real photos of the partners and events, the approved client logos, and simple graphics drawn in code.
