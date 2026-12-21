# Korea Lens detail template contract

Status: current implementation contract  
Scope: 12 Korea Lens titles × `en`, `ko`, `ja`, `zh`, `es`

## One rendering path

All 12 records resolve through `getKoreaLens()` and render with `KoreaLensPilot` for every locale. Locale changes display copy and the official localized work title; it does not select another page template.

The shared locale layout owns the only global `header`, `main` and `footer`. `KoreaLensPilot` owns the only page `h1` and does not render another site shell.

## Fixed section order

1. Hero collage and trust state
2. Korea Lens choice
3. Three-step promise
4. Editorial thesis
5. Moments that stay
6. Korea behind the scene
7. Place cards and map
8. Free Trip Cut
9. Reality check
10. Next actions
11. Editorial sources

The renderer marks these regions with `data-korea-lens-template="v1"` and ordered `data-lens-section` values so structural regression tests do not depend on generated CSS Module class names.

## Per-title editing surface

Editors change data, not JSX:

- `heroMediaId`, `secondaryMediaId` and `presentation.mediaFocus`
- work-specific title, thesis, moments and presentation copy
- choices, experiences and Trip Cuts
- places, coordinates and operational facts
- evidence, reality checks and SEO fields

The renderer, component hierarchy and section order remain shared.

## Schema enforcement

The catalog fails the build when:

- the catalog does not contain exactly 12 records;
- lens, choice, experience, place or evidence IDs are duplicated;
- a choice points to a missing experience or Trip Cut;
- an experience points to a missing place or evidence record;
- a place or operational fact points to missing evidence;
- an editorial source or crop-focus override points to an unknown record.

## Current titles

- When Life Gives You Tangerines
- Culinary Class Wars
- Squid Game
- KPop Demon Hunters
- Queen of Tears
- Lovely Runner
- Welcome to Samdal-ri
- Our Blues
- Guardian: The Lonely and Great God (Goblin)
- Itaewon Class
- Hometown Cha-Cha-Cha
- Twenty-Five Twenty-One
