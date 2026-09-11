# Gate 7 Visual Consistency Plan

> Status: local implementation complete; domain release pending review  
> Visual source of truth: `/en/shows/when-life-gives-you-tangerines`  
> Next gate: **Gate 7 — Domain Release**

## Locked rules

- Approved product and editorial copy is immutable during visual alignment.
- Paperlogy 600–800 is used for work titles, propositions and section headings.
- Pretendard 400/600/700 is used for body copy, controls, status and evidence text.
- The palette stays within warm white, cobalt, electric blue, sky blue, sun yellow, travel orange, cloud gray and ink.
- The wordmark keeps the approved orange `K`, sky-blue `SPOT` and `KOREA LENS` descriptor, with no dot or generic travel mark.
- Ordinary sourced photographs use a flat white Polaroid mount with a square image edge, visible source margin and restrained shadow.
- Only the hero may use the full collage grammar: torn neutral paper, yellow and blue paper, two sourced photographs, one note, two stamps, a sketched route and a hand-drawn paper plane.
- Content cards remain straight and readable. They do not inherit the hero's rotation, stickers or overlap.

## Divergence found

| Area | Before alignment | Approved direction |
|---|---|---|
| Global display type | Libre Caslon / Noto Serif | Paperlogy |
| Global body and UI | Inter / Noto Sans | Pretendard |
| Home hero | One photograph and three paper shapes | Full Korea Lens collage grammar |
| Wordmark | `K·SPOT Travel` | Two-color `KSPOT` + `KOREA LENS` |
| Featured and planner images | Image inside a conventional card | Flat Polaroid mount with source margin |
| City images | Full-bleed dark overlay | Separate Polaroid image and editorial copy |
| Paid Edition samples | Polaroid treatment already present | Retain |

## Applied locally

1. Replaced the locale-dependent serif/sans stack with self-hosted Paperlogy and Pretendard.
2. Matched the shared header and footer wordmark to the Korea Lens reference.
3. Expanded the home hero to three sourced photographs, torn paper layers, a top-view aircraft route and two passport stamps.
4. Kept every approved home, planner and Paid Edition sentence unchanged.
5. Applied the Polaroid treatment to featured Lens, city and My Korea Lens selection photography.
6. Preserved the existing Korea Lens pilot composition and Paid Edition sample treatment.
7. Added a generated handmade-paper texture and rebuilt the home hero as a timed layered scene: paper unfolds, color layers rise, photographs develop, notes land, the plane draws its route, and stamps settle before the composition becomes still.
8. Increased the collage realism with three sourced photographs, textured torn-paper depth and four-direction convergence; replaced the paper-plane drawing with a generated transparent top-view aircraft, tapered the dashed route through six brush-width segments, aligned the global wordmark colors to the Jeju reference and applied the shared Paperlogy/Pretendard, paper-header and Polaroid rules to show, spot, route, food and guide detail pages without changing their copy.
9. Replaced the loose per-page wrapper convention with shared `EditorialDetailShell`, `EditorialDetailHeader` and `EditorialPolaroid` components. The common order is breadcrumb → paper title field → hero or photo placeholder → category content → verification/footer information.
10. Kept the shared cobalt title, paper grain, typography and photo mount across categories. Category identity is limited to the secondary ink wash: yellow for shows/routes, sky blue for spots, burnt orange for food and deep teal for guides.
11. Bundled the three home/Jeju hero photographs locally to prevent remote-image breakage while retaining their visible Wikimedia attribution.
12. Rebuilt both collage stamps from transparent, distressed ink impressions and synchronized the route reveal to trail the aircraft before erasing from the origin after arrival.

## Release checks

- [x] Desktop visual comparison against the reference page
- [x] Mobile selector order, text fit and horizontal overflow check
- [x] Home, Korea Lens, My Korea Lens and Paid Edition smoke test
- [x] Production build
- [ ] User visual approval
- [ ] Gate 7 — Domain Release
