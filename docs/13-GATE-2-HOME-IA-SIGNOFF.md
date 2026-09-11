# Gate 2 — Home and IA Prototype Sign-off

Date: 2026-09-09  
Status: **Complete**  
Release scope: local prototype only

## Completion criteria

- The home page explains `WATCHED → UNDERSTAND → EXPERIENCE` before asking the visitor to browse a long catalog.
- A visitor can search by title, feeling, or city and open the matched Korea Lens.
- Featured Lens, Screen Connections, Cities, and Trip Editions form one understandable information path.
- The mobile first screen communicates what Korea Lens does and provides an immediate action.
- No production deployment is included in this gate.

## Implemented prototype

### Home information architecture

1. Korea Lens hero and interactive search
2. `WATCHED → UNDERSTAND → EXPERIENCE` explanation
3. Three representative Korea Lens entries
4. Screen Connection evidence model
5. City entry points for Seoul, Jeju, and Busan
6. Multi-day Trip Edition entry points
7. My Korea Lens call to action

### Primary navigation

- Titles
- Korea Lens
- Cities
- Trip Editions
- Guide
- My trip

### Representative Lens set

- *When Life Gives You Tangerines* — Jeju
- *Culinary Class Wars* — Seoul food context
- *Squid Game* — Seoul Forest Station or Ssangmun

## Gate 1 corrections carried into the prototype

- The *Squid Game* station reference is Seoul Forest Station rather than Yangjae Citizens' Forest Station.
- The unsupported `300%` reservation claim was removed from *Culinary Class Wars* content.
- The unsupported tourism-surge statement was removed from *When Life Gives You Tangerines* content.
- Screen Connections distinguish exact places, cultural context, and editor pairings.

## Verification

- `npm run build`: passed; 642 static pages generated.
- Changed-file ESLint: passed.
- Desktop responsive check at 1440 × 1000: passed.
- Mobile responsive check at 390 × 844: passed with no horizontal overflow.
- Mobile navigation: opened with all six intended destinations visible.
- Home search: `squid` returned the correct Lens and opened `/en/shows/squid-game`.
- Korean mobile first screen: purpose, search, and primary actions visible and readable.
- Browser console warnings/errors during the checked flow: none.

The full repository lint command remains affected by pre-existing AppleDouble `._*` files and unrelated existing React rule failures. Gate 2 files pass targeted lint and the production build.

## Gate decision

Gate 2 is complete. The approved next stage is **Gate 3 — My Korea Lens Prototype**. It will define the content-tag model, the 3–5 title selection flow, result-generation rules, connected Lens/City/Trip recommendations, and login-free save/share behavior.
