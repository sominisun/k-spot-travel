# Korea Lens implementation contract

> Status: active source-of-truth contract  
> Product source: `05-LEAN-BUSINESS-MASTER.md`  
> Visual source: `09-KOREA-LENS-VISUAL-PILOT.md` plus the accepted user corrections recorded below  
> Reference implementation: English `When Life Gives You Tangerines` Korea Lens

This contract prevents a narrower gate checklist from being treated as a change to the final product plan. A gate can record technical progress, but it does not override the product master or this accepted visual contract.

## 1. Source priority

When documents or implementation disagree, use this order:

1. The user's latest explicit direction.
2. This implementation contract.
3. `05-LEAN-BUSINESS-MASTER.md` for product scope and content structure.
4. `09-KOREA-LENS-VISUAL-PILOT.md` for typography, color, photography and motion.
5. Approved manuscripts `07`, `10` and `11` for title-specific editorial content.
6. Gate sign-off documents as progress records only.

## 2. Locked visual rules

- Display titles and section propositions use Paperlogy.
- Body, controls, evidence labels and operational information use Pretendard.
- The K-SPOT wordmark uses Travel Orange `#FFAE20` for `K` and Sky Blue `#2497C9` for `SPOT`.
- A Korea Lens hero uses a realistic layered editorial collage with sourced travel photography.
- Ordinary place photography uses a single flat Polaroid mount with a white credit margin and restrained shadow.
- A verified place without approved photography uses a deliberate full-width editorial card. It does not reserve an empty image column.
- Content cards stay flat and aligned. They do not tilt, overlap or acquire decorative stickers.
- Decorative dotted route dividers and airplane trails are not used on Korea Lens detail pages.
- Entry motion runs once and ends in a stable composition. It stops under `prefers-reduced-motion: reduce`.
- Mobile places the choice and save controls before the supporting hero image, with full-width editorial choice rows below 430px.

## 3. Required Korea Lens sequence

Every published representative Lens uses the same product sequence:

1. Hero, trust status and emotion-first choice
2. The Korea It Showed
3. Moments That Stay With You
4. Korea Behind the Scene
5. Honest place or experience connections
6. One Free Trip Cut for the selected choice
7. Reality Check
8. Continue the Story
9. Editorial sources

The title-specific content changes. The evidence language, spacing, typography and interaction model do not.

## 4. Evidence contract

Every experience states why it belongs and uses one of these connection types:

- `exact`: an official source supports the filming or screen connection.
- `cultural-context`: the place explains a culture, behavior or system shown by the work.
- `editorial-pairing`: K-SPOT chose it to create a coherent visit and does not claim a filming connection.

Evidence and access are separate decisions. A filmed location can be private, dismantled or unsuitable for routing. Dynamic hours, prices, menus, reservations and transport facts carry their own source and checked date.

## 5. Publication states

- A title becomes a published Korea Lens only after the complete sequence, evidence labels, sources and Reality Check are implemented.
- Titles with only a hero and generic filming-location list remain catalogue title pages.
- The first implementation set is limited to:
  - When Life Gives You Tangerines
  - Culinary Class Wars, Season 1 scope
  - Squid Game
- Approved manuscripts remain the editorial source. Implementation may shorten copy for screen readability but must preserve the claims, cautions and distinctions.

The shared template also renders the following catalogue profiles as clearly labelled editorial previews. These pages are `noindex` until their title-specific manuscript, filming evidence and live-access checks meet the publication checklist:

- KPop Demon Hunters
- Queen of Tears
- Lovely Runner
- Welcome to Samdal-ri
- Our Blues
- Goblin
- Itaewon Class
- Hometown Cha-Cha-Cha
- Twenty-Five Twenty-One

## 6. Acceptance checklist

A representative Lens is complete when:

- it is rendered from the shared `KoreaLensRecord` model;
- both choices change experiences and the free Trip Cut;
- saved choices appear in Saved;
- maps include only records with usable public coordinates;
- every operational fact has a source and checked date;
- no unrelated affiliate CTA is inserted;
- no production still is self-hosted without permission;
- desktop and mobile preserve the shared hierarchy;
- keyboard controls, reduced motion and image fallbacks work;
- the production build passes.
