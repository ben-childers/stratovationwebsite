# Site build state (as of Dec 14 2026)

- First version built Dec 12 and merged to `main` as PR 1. Ben's verdict after seeing it: the layout misses the mark, the whole page should be a bento grid. See `docs/wireframes/`.
- Stack: Astro static site, content collections (`src/content/services/*.md`, `src/content/ideas/*.md`), data in `src/data/`, config in `src/config.ts`, tokens in `src/styles/global.css`, `netlify.toml` with 301 redirects, `npm run a11y` runs axe-core.
- Fonts self-hosted in `public/fonts/`. Logos in `public/logos/`. Share image drawn in code at `public/share/default.png`.
- HubSpot: forms post to Forms API v3; portal and form GUIDs come from `PUBLIC_HUBSPOT_*` env vars (see `.env.example`). Not yet supplied.
- Readiness test: 8 questions, 4 dimensions (capacity, direction, guardrails, habits), 0 to 24, three bands; weakest dimension picks the first move. Draft, partners to confirm. Lives in `src/data/readiness.ts`. On the colour mock-up it is called "Find your dividend".
- Placeholders on the site carry red "Draft" / "To confirm" notes. Set `status: confirmed` in a content file to remove its banner.

## Still needed from Ben

HubSpot portal and form IDs, Netlify connection, partner photos and confirmed bios, confirmed quotes, contact email (placeholder hello@stratovation.digital) and LinkedIn URLs, which events are public, community name, client permissions for the three case studies.

## Next

Maan's feedback on the colour home page, then rebuild the Astro layout to match the mock-ups, home page first. Service pages launch as placeholders and are filled in one at a time as each is confirmed.
