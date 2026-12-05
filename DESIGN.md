# DESIGN.md: Nawwariyah Dhiya (managerialnawwa)

## Identity & Personality
- **Subject:** Nawwariyah Dhiya (Nawwa), Managerial & Executive Leader across youth governance, travel operations, creative media, and venture building.
- **Voice:** Decisive, structured, warm, accountable. Focuses on how she is *in charge* of systems, governance, and brand execution rather than listing passive titles.
- **Dials:** `ENERGY 3 / RHYTHM 3 / MOTION 3`

## Written Reasons for Major Decisions (R-31)
- **Palette (`#fbfaf8` ivory, `#16291d` deep forest, `#cbe438` chartreuse lime, `#b81d5b` deep magenta):** Directly extracted from Nawwa's personal Canva business card, darkened on magenta (`#b81d5b`) and muted copy (`#425448`) so every text pairing passes WCAG AA contrast.
- **Typography (`Fraunces` serif + `Plus Jakarta Sans` sans):** `Fraunces` brings editorial authority to headlines and index numerals (`01` to `04`), while `Plus Jakarta Sans` keeps dense operational case studies crisp and legible.
- **Layout & Section Rhythm (RHYTHM 3):** Every section uses a distinct composition tailored to its content: (1) Asymmetric Hero with layered portrait frame, (2) Full-bleed curved forest Manifesto band, (3) Sticky-stacking Executive Case Study deck with native `<dialog>` story reader, (4) Alternating split-row Live Website Showcase, (5) Photo-featured Academic ledger, and (6) Interactive Contact & Brief studio.
- **Radius Hierarchy (R-11):** `6px` for structural labels and form inputs, `20px-26px` for editorial cards and frames, `999px` reserved strictly for primary CTAs and filter tabs.
- **Official Brand Logos (R-04, R-23):** Four official client-supplied brand logos (`logo-nexthour.png`, `logo-yri.png`, `logo-mutawwifmu.png`, `logo-youtz.png`) anchor every venture chip, sticky case-study card, and story dialog instead of generic icon-library glyphs.
- **Motion Choreography (MOTION 3, R-19):** Zero endless idle loops; all motion is user-triggered or scroll-scrubbed via GSAP `ScrollTrigger` and Motion (`useScroll` contour parallax, hero line mask reveal, sticky card scale-down stack, word-by-word manifesto illumination, `layoutId` sliding filter tab, and scroll-scrubbed browser frames), with full `prefers-reduced-motion` support.
