# Korea Lens Stage 5 user-flow QA

Checked: 2026-09-13  
Scope: 12 Korea Lens records, five locales, desktop and mobile layouts

## Completion criteria

A Korea Lens detail must let a visitor choose a Lens, inspect every place and its operating notes, open a labelled route map, save or remove the Lens, and open the supporting evidence. The same actions must remain usable with a keyboard, must not rely on an unnamed control, and must emit the agreed analytics events after consent.

## User-flow verification

The 12 English detail pages were exercised through both choices. This covered 24 selected states, 34 rendered place cards, 32 map markers and 39 listed evidence links.

| Check | Result |
| --- | ---: |
| Pages completing choice → place → map → save → sources | 12 / 12 |
| Choice states completing the route | 24 / 24 |
| Maps opening, labelling and closing | 24 / 24 |
| Save state toggling and returning to its starting state | 12 / 12 |
| Unnamed interactive controls | 0 |
| Pages with duplicate `main` or `h1` | 0 |
| Flow issues after fixes | 0 |

The Jeju, Culinary Class Wars and Goblin representatives were also operated with keyboard input. Space selected a choice and toggled save; Enter opened practical details, the route map and the evidence list. Focus remained on the operated control and the common focus ring was visible.

## Analytics verification

The browser event and consent-aware `gtag` forwarding paths were checked together. The run emitted and forwarded 166 Korea Lens events:

| Event | Observed |
| --- | ---: |
| `korea_lens_viewed` | 12 |
| `korea_lens_choice_selected` | 24 |
| `korea_lens_saved` | 24 |
| `korea_lens_place_expanded` | 34 |
| `korea_lens_map_toggled` | 48 |
| `korea_lens_sources_toggled` | 12 |
| `korea_lens_source_opened` | 12 |

Source-open events now identify the evidence record and whether the click came from a place detail or the complete source list. Map events are emitted outside the React state updater, which prevents Strict Mode from duplicating them in development.

## Visual regression

The full matrix covered 12 titles × five locales × two viewports = 120 rendered pages, with both choices on every page.

| Check | Result |
| --- | ---: |
| Failed or unfinished images after lazy-load settlement | 0 |
| Page, title or place-card horizontal overflow | 0 |
| Missing map regions or evidence lists | 0 |
| Source-link truncation | 0 |
| Choice-summary truncation | 0 |
| Maximum title length | 3 lines |

On mobile, the selected route summary now wraps instead of hiding text behind an ellipsis, the map control has enough height for translated text, and the closed Companion launcher is reduced to an icon so it does not cover the choice cards. Paperlogy remains the display face and Pretendard remains the body face.

## Image and map fixes

- A place card first uses its explicit registered image and then falls back to a valid image registered under the same place slug.
- No unrelated photo is substituted for a place without a licensed registered asset; those records keep the intentional no-photo editorial card.
- A secondary hero photo is omitted when it resolves to the same asset as the main hero photo. This removes the duplicate Our Blues composition.
- The main hero photo starts developing earlier, avoiding a large blank Polaroid during the initial collage assembly while preserving the layered motion.
- Approximate coordinates were added for Trid and Sabang Memorial Park so both selected routes retain usable map markers.

## Build verification

- `npm run lint`: passed
- `npx tsc --noEmit`: passed
- `npm run build`: passed; 657 static pages generated
- Preview deployment: [Stage 5 preview](https://k-spot-travel-v2-2oyyh6cpe-somins-projects-d79c4fb5.vercel.app/en/shows/when-life-gives-you-tangerines?ga_debug=1) (`READY`)
- Preview route smoke test: 12 / 12 Korea Lens detail pages returned the application HTML
- Preview image smoke test: 15 / 15 referenced editorial assets returned successfully
- Preview representative flow: Jeju, Culinary Class Wars and Goblin completed choice, practical details, map, save and evidence interactions
- Preview GA4 DebugView: choice, place, map, save, evidence-toggle and source-open events received

The desktop and mobile checks use browser viewports. A physical phone remains the final manual device check; the preview is protected by the project's Vercel login.
