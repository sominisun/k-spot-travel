# Korea Lens Visual Pilot

> Status: implemented visual direction for the English pilot  
> Reference page: `When Life Gives You Tangerines`  
> This page-level direction supersedes the legacy visual-language note in section 1.3 of `08-KOREA-LENS-WIREFRAME-CMS-SPEC.md` for the pilot only.

## 1. Landing-page idea

Korea Lens is presented as a **screen-to-trip choice product**, not as a filming-location article.

```text
TITLE I WATCHED
→ FEELING THAT STAYED
→ ONE COAST TO CHOOSE
→ HONEST PLACE CONNECTIONS
→ A DAY I CAN SAVE
```

East and West remain route metadata. The first choice uses the emotional reason to travel:

- **The sea that raised them** → East Jeju
- **The coast that lets you breathe** → West Jeju

## 2. Text hierarchy

| Tier | Use | Typeface | Weight | Rule |
|---|---|---|---:|---|
| Display 01 | Work title | Paperlogy | 800 | 2–3 short lines; title only |
| Display 02 | Hero and section proposition | Paperlogy | 600–800 | One idea per heading |
| Body 01 | Thesis, place meaning, decision copy | Pretendard | 400 | 14–17px; short paragraphs |
| UI 01 | Buttons, choices, status and route labels | Pretendard | 600–700 | Direct verbs and current state |
| Micro 01 | Evidence type, eyebrow and timestamps | Pretendard | 600–700 | 7–10px uppercase with spacing |

Paperlogy is not used for long reading text. Pretendard owns every operational and trust-related sentence.

## 3. Color roles

| Token | Value | Role |
|---|---|---|
| White | `#FFFFFF` | The single page and card background |
| Cobalt | `#315ADE` | Main titles, primary action and trust |
| Electric Blue | `#168CF4` | Hover and active movement |
| Sun Yellow | `#FFD23F` | Collage paper and anticipation |
| Travel Orange | `#FFAE20` | Warm conversion blocks and route energy |
| Sky Blue | `#2497C9` | Confirmed state and continuation |
| Sky Blue Ink | `#176482` | Accessible small text derived from Sky Blue |
| Cloud Gray | `#F3F5F7` | Trip Cut, Reality Check and ad separation |
| Gray 200 | `#D9E0E7` | Dividers and inactive states |
| Ink | `#17243D` | Body contrast on bright colors |

The hero uses one warm-white field and a tactile travel-journal composition. Torn neutral paper, a restrained newsprint fragment and a watercolor wash sit behind two licensed Jeju photographs. White photo mounts keep the scenery distinct from the palette. Page backgrounds below the hero remain white, while color returns inside purposeful modules: the three behavior cards, conversion cards and compact status elements. Cloud Gray separates dense operational content without dulling the travel mood.

The wordmark has no dot or travel-platform symbol. `K` uses Travel Orange and `SPOT` uses Sky Blue, so the name is recognised through typography and a stable two-color split rather than a generic travel mark.

## 4. Shape and motion rules

- Timeline numbers are solid blue circles with white numerals. East/West selection checks remain circular.
- Trust labels and content panels use a restrained `4–6px` radius. Timeline markers and selection controls are the only circles.
- The selector rests as a borderless white surface against the warm hero background. Standard card dividers use a `0.5px` hairline, and save actions use solid color without a resting border. The collage is exempt because its torn paper and photo mounts need physical depth.
- Selected choices use a quiet blue wash and a single hairline; inset color bars and double-edge effects are prohibited.
- Trip Cut and Reality Check are open editorial bands with top and bottom rules. They do not use rounded gray boxes or colored side bars.
- Place photography uses one flat Polaroid mount per card: a square image edge, white credit margin and restrained shadow. It does not repeat the hero collage, rotate, overlap or add stickers. A place without a verified image uses a deliberate full-width editorial card instead of reserving an empty media column.
- Content cards do not float or tilt. Hierarchy comes from color role, type, spacing and border weight.
- The hero collage is limited to two sourced photographs, torn neutral paper, one newsprint fragment, one watercolor wash, one note, two K-SPOT travel stamps and a sketched route. The collage bleeds into the right page margin so the photograph does not shrink to preserve artificial left-right symmetry.
- The smaller Polaroid and its folded upper-left paper corner sit above the passport stamps, preserving the physical order of a photograph placed over stamped paper.
- The hero copy rises first. Paper unfolds, the `#2497C9` watercolor field spreads, and a yellow torn strip rises behind the photograph. A hand-drawn paper plane leads one long, translucent dotted route through one continuous oval loop before leaving diagonally toward the upper-right. Its trailing fold is anchored to the route and it stops mostly outside the main photograph, with only the tail brushing its upper-right corner across the yellow paper boundary. The plane starts from the route origin instead of appearing at the SVG origin. The trail starts just after the plane, stays close behind it, and erases progressively from its starting point after the plane stops; the mask becomes fully transparent at the end so no endpoint fragment remains. The main photograph develops from monochrome to color and the second photograph opens like a printed travel snapshot.
- Pointer-following motion is prohibited. The sequence is noticeable on entry, ends in a stable composition and never repeats while the traveler reads or chooses East/West.
- Saving changes `Save [coast] Lens` to `Saved to My Lens`; the border disappears, the button color changes, and the heart fills with one short confirmation pulse.
- The Korea Lens thesis title stays briefly fixed on desktop while its explanation passes, adapting the scroll-led type behavior observed on the official Paperlogy page.
- A small downward cue connects the first choice to the sequence “Meaning → places → one real day.”
- Route switching, saving, map expansion and practical-detail expansion remain the meaningful interactions.
- There is no scroll hijacking, autoplay video or looping carousel.
- With `prefers-reduced-motion: reduce`, entry motion and the directional cue stop.

## 5. Page sequence

1. Minimal Korea Lens navigation
2. Work title and travel proposition
3. Visible trust status
4. Emotion-first East/West choice and save action
5. Watched → Understand → Experience promise
6. Lens interpretation
7. Honest place connections
8. Free Trip Cut
9. One advertisement slot
10. Travel behavior
11. Reality Check
12. Route and My Korea Lens continuation

On mobile, the selector and save action appear before the hero image. Below `430px`, the two choices become full-width editorial rows so the feeling, explanation and route cue remain readable without truncation. The image supports the decision rather than delaying it.

Korea Lens interactions are emitted through `ks2:lens-event` and forwarded by the shared analytics bridge only after analytics consent. The bridge remains provider-isolated from the page and activates Google Analytics when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is configured. Tracked actions cover route choice, save state, practical-detail expansion, official-source clicks, map state, source-list state and the two onward journeys.

## 6. Pilot gates

The direction may expand to other works only if the pilot confirms:

1. Users understand “what I watched becomes how I travel.”
2. The emotional choice is stronger than a location list.
3. Trust labels help the decision without leading the page.
4. The post-value advertisement does not interrupt the free itinerary.

## 7. Font rights

- Paperlogy: SIL Open Font License 1.1; commercial use is permitted by the official distributor.
- Pretendard: SIL Open Font License 1.1; the official repository explicitly permits commercial use, modification and redistribution.
- Font binaries are self-hosted. License texts and source notes are kept in `public/fonts/`.
