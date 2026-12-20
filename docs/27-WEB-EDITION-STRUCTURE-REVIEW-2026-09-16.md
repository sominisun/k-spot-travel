# Web + paid edition: structure review

Status: the user subsequently authorized applying the structure, with a visible map and itinerary, to the existing common template. Local implementation and validation are recorded in [document 28](28-ROUTE-FIRST-TEMPLATE-2026-09-16.md). This document preserves the phase 1 review scope; the full paid download has not been replaced and no domain release was performed.

## Decision order

1. Agree the information hierarchy, free/paid boundary and photo allocation using the working web preview and three actual PDF pages together.
2. After acceptance, integrate the approved structure into the existing common template for When Life Gives You Tangerines, Culinary Class Wars and Squid Game. Verify real save, map, language and consent-aware analytics behavior.
3. Reuse that verified template for the other nine titles. Adjust only title-specific photos, copy and operating data. Verify all five languages and mobile flows.
4. Refine decorative detail and motion only after the structure works. Keep Paperlogy headings, Pretendard body text, the existing blue/teal/gold palette, white background and photographic polaroids throughout.

This replaces the next-step order in document 26. The accepted sequence puts the paid core pages alongside the web prototype before representative-title implementation.

## Review surfaces

- `/design-preview`: screen connection → actual place photograph → concise reason for this day → time, travel, budget and best days → route/save → paid preparation details.
- `/design-preview?view=edition`: Map / Transfers / Plan B, each with Proposed page / Current PDF comparison and enlargement.
- `output/pdf/old-seoul-core-pages-review.pdf`: three review pages, 420 × 780 pt. Public local-preview copy under `public/design-preview/edition/`.

The current paid product remains the existing ten-page edition. Its PDF has not been replaced. The web explicitly labels the new pages as review material outside that download.

## What changed

### Web

- True Beauty, Street Food and Vincenzo choices change the main real photograph and reason to visit together. They are three entry points into the same Old Seoul route, not three invented itineraries. The screen states that the four stops remain the same.
- Display time, approximate walking distance plus subway, per-person budget and recommended days before the primary route action.
- A first-screen route button and separate Save action establish the next step. Physical-effort and booking context sit beside these actions. Detailed scene evidence and current operating data are available below.
- Current preview storage remains local-only, separate from real My Korea Lens data. Changing preview screens retains the chosen story.
- Free value: choose a day, save places and open maps. Paid value: timed transfers, Korean address cards, fallbacks and a portable itinerary. No claim that basic map access requires payment.

### Paid pages

1. **Map:** replace the timeline-only representation with a north-up area diagram, visit-order arrows and four clickable destinations. Explicitly label the diagram not to scale and not a street route. Live navigation is opened in Naver Map.
2. **Transfers:** show each leg's departure/arrival allowance, lines, change station, exit and next action. Correct the old summary's “one subway transfer” to two subway legs, each with a line change. Separate the 12:30–13:00 buffer from the preceding 30-minute transfer. Times remain editorial allowances, not live estimates.
3. **Plan B:** show what to replace, retain and expect for rain/Sunday, a late start and low energy. A shorter day is explicitly not a step-free route. The museum alternative has closure guidance and an official source link.

These are core-page prototypes, not a new complete ten-page paid edition. Remaining pages, cover, delivery file and checkout wording must be reconciled only after acceptance. A preview PDF is publicly available locally for review; do not reuse this public asset path for a protected full paid download.

## Source boundary

- Existing route, price ranges and general operating information come from `src/data/old-seoul-edition.json`, checked 2026-09-09. This work does not claim a new check of every stop or fare.
- [Seoul Museum of Craft Art visitor information](https://craftmuseum.seoul.go.kr/preview/visit), read 2026-09-16: daytime exhibition hours 10:00–18:00; normally closed Mondays, with public-holiday exceptions; general admission free, some hired exhibitions may charge; Anguk Exit 1 approach. Temporary evening extensions are not required for the proposed daytime slot.
- [Seoul Metropolitan Government Bukchon restrictions](https://english.seoul.go.kr/notice-on-restrictions-for-tourist-visits-to-bukchon-special-management-area-effective-from-november-2024/), read 2026-09-16: red-zone visitor hours and Sunday alleyway rest day. The public-area route and residential restrictions must remain distinct.
- Official filming links and three photo licenses remain in `screen-connections.ts`, the preview and document 26. Real location photos are not presented as episode stills.

## Acceptance questions

- Does the opening explain why a fan of the title would want this particular day without a long article?
- Are the route, time, cost and physical effort understandable before choosing the day?
- Do the paid pages visibly remove preparation work beyond the free map and place list?
- Can someone change a plan without rebuilding the rest of the itinerary?
- Is the same font, photographic style and visual hierarchy suitable for all three representative titles?

Do not force Old Seoul on a Jeju result. During phase 2, show a paid edition only when geography and day preference match an actual available product. Otherwise keep a useful free route and honest product availability.

## Validation

- Headless Chrome: 1440×900, 390×844, 375×812 and 320×740. Checked photograph decoding, no horizontal overflow, three story selections, four destination links, local save after reload, three current/proposed PDF comparisons, alternative detail controls, PDF serving, dialog Escape and focus return. No runtime errors in these flows.
- These are browser viewport checks, not physical-device or GA4 DebugView verification.
- PDF: all three pages rendered and inspected; Paperlogy and Pretendard embedded; 12 URI links; public review copy identical to output. Diagram is an orientation aid, not a GPS or street map.
- ESLint for the preview route and TypeScript check pass. No production build/deployment is claimed.

## Rebuilding the review artifact

Use Python with `reportlab`, `fonttools` and `brotli`. The script converts the existing licensed WOFF2 assets to temporary TTFs without changing their outlines.

```sh
python3 scripts/build-edition-review.py
pdftoppm -scale-to 1400 -png output/pdf/old-seoul-core-pages-review.pdf public/design-preview/edition/review
cp output/pdf/old-seoul-core-pages-review.pdf public/design-preview/edition/old-seoul-core-pages-review.pdf
```

Existing PDF comparison images are rendered from pages 3, 9 and 8 of the unchanged version 1.0 artifact.
