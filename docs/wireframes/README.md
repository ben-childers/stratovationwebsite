# Bento wireframes and the colour home page

Live canvas (Design artifact, public link): https://claude.ai/artifact/88rpXxyzEzMN4CabBdKUtT

Ben's direction, Dec 13 2026: the first build (PR 1) "misses the mark". The whole page should be laid out as a bento grid, not bento cards inside conventional sections. References: iconwerk.com and procreate.com. Aspirational firm: IDEO. Visitors mostly arrive warm from events (debates, talks, Cool/Scary AI), so above the fold should recreate that energy rather than explain the firm.

## What is here

- `renders/` – PNG of every artboard at native size (desktop 1440 wide, phone 390 wide). Start with `12-round4-home-colour-desktop.png` and `13-round4-home-colour-phone.png`: that is the approved direction.
- `frames/` – the source of each artboard as a design-canvas frame (`.dc.html`). They use the canvas runtime's templating (`sc-for`, `sc-if`) and will not render as plain HTML on their own; the renders are the readable version.
- `assets/` – the hero photo and the logos the frames reference.
- `canvas.json` – artboard positions and page layout from the canvas.

## Rounds and decisions

| Round | Artboards | Outcome |
| --- | --- | --- |
| 1. Three directions | A tile wall (iconwerk), B anchored bento (procreate), C bento with a reading spine | Ben chose C |
| 2. Jobs to be done + nav | N1 hamburger menu with flipping service tiles (desktop + phone); N2 left rail (rejected, not kept on canvas) | Ben chose N1. Readiness test button stays visible outside the hamburger |
| 3. Inner pages | Mission Dividend (desktop + phone), Fractional leadership (desktop, template for other service pages) | Pattern: open hero with the job, bento for who / problem / entry offer / walk away / why us / story, wide path tile, full-width entry offer tile |
| 4. Colour home page | Home colour desktop, home colour phone, above the fold | Approved by Ben Dec 13 14:28. Shared with Maan for her take |

## Decisions carried into the build

- Service tiles are framed as jobs to be done ("Is this you?"), flip on click to describe what the work looks and feels like, no flip-back button.
- Hero: Ben's busy workshop photo kept clean, with our own hand-drawn SVG marks (never IDEO's). Headline "Don't spend your AI dividend / on ___" with a rotating last word.
- The gradient tile beside the hero is a positioning statement Ben chose: "Spend it on the mission." The AI dividend should go to intrapreneurial, innovative work that moves organizations closer to their mission. Button: "Find your dividend" (replaces "Take the readiness test" everywhere).
- No sub-line under the headline. Mission Dividend is the 72px title of its gradient tile.
- "How we work" is a dark tile: statement left, three coral action lines right.
- Three client story tiles: 4Site Studios, PETA, Marie Curie. Tints sampled from logos: 4Site orange #E07800, PETA blue #1E6FBE, Marie Curie blue #0050A0 + yellow #F0C000. Marie Curie is not on the brief's approved logo list, permission to confirm.
- Client logo strip: larger logos, auto-scrolling marquee, 4 in view on desktop (3 on phone), paused under reduced motion.
- Cool/Scary AI tile copy is Ben's own: "Cool or scary? Let's talk about it all." Web show and online debates from Jan 2027; in-person debates and events in 2027 in Manila, Toronto, LA and DC; archive of impact reports from more than two dozen past events; button "Visit coolslashscary.ai".
- Type: Urbanist 900 for display, Red Hat Display for text. Palette: blue #0D64B0, violet #6E61CA, coral #F95454, ink #1C1C28.

## Next step

Rebuild the Astro site to match the colour mock-ups, home page first, once Maan's feedback is in.
