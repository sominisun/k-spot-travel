# Korea Lens Stage 4 editorial QA

Checked: 2026-09-11  
Scope: 12 Korea Lens details × `en`, `ko`, `ja`, `zh`, `es` × desktop and mobile

## Automated visual contract

The production build was inspected across 120 route and viewport combinations. Both editorial choices were selected on every page, the map was opened, and the source list was expanded.

| Check | Result |
| --- | ---: |
| Horizontal document overflow | 0 |
| Visible content outside viewport | 0 |
| Broken or unavailable images | 0 |
| Images still loading after the wait boundary | 0 |
| Place cards outside viewport | 0 |
| Missing maps | 0 |
| Source-link overflow | 0 |
| Missing source lists | 0 |

The longest title uses three balanced lines: `Goblin` in English and Spanish on desktop, and English on mobile. Desktop place cards measure 410–465 px. Mobile cards remain content-height driven; the largest card is 924 px and stays inside the viewport without horizontal clipping.

## Image decisions

- Mirrored the 13 Korea Lens Wikimedia images used by the template into `public/photos/editorial` so the experience does not depend on Wikimedia request throttling.
- Preserved each image's Wikimedia page, author and license in `src/data/images.ts`; the existing visible credit component remains unchanged.
- Missing licensed place photos use the established no-photo editorial card instead of rendering an unavailable-image placeholder.
- `Queen of Tears` uses a Seoul context image in the hero; The Hyundai Seoul and Museum Wave remain no-photo cards because no suitable licensed place image is registered.
- `Welcome to Samdal-ri` uses Gwaneumsa as its verified hero; Secret Forest and Sinchang coast remain no-photo cards.
- `Our Blues` uses Geumneung Beach as its verified hero; Goseong Fifth-day Market remains a no-photo card.
- `Goblin` uses the Woljeongsa entrance as its verified hero. The unrelated Jumunjin Beach bus-stop image was removed, and Jumunjin Breakwater now uses a no-photo card.

## Editorial and operational corrections

- Replaced the unavailable Goblin source URL with the current VISITKOREA Jumunjin Breakwater entry.
- Removed a wave-warning claim from the structured operating facts because the replacement source does not publish that claim.
- Corrected Goseong Fifth-day Market's published hours to `08:00–14:00` while keeping the note that individual stalls may close earlier.
- Confirmed that all 38 evidence links return a successful response.
- Confirmed that every choice points to an existing experience and Trip Cut, and every place, operating fact and source reference resolves within the 12-record catalog.

This QA verifies remote editorial evidence and current published visitor information. Records with `fieldChecked: false` remain visibly marked as not yet checked on site.
