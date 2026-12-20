# Traditional Chinese and six independent PDF editions

## Delivery contract

- Locales retained: English, Korean, Japanese, Simplified Chinese, Spanish. Added Traditional Chinese (`zh-hant`). Selector order: EN / JA / Hant / Hans / KO / ES.
- Traditional Chinese uses Taiwan vocabulary; footer and PDF page 2 explain Hong Kong equivalents. Korean destination names/addresses, KRW prices, transit numbers/colors and geographic coordinates stay shared.
- One existing $4.90 one-time purchase includes six independently readable 10-page PDFs. Web locale selects the initial PDF; the return page permits another language without another purchase.
- These are translations of the same Old Seoul route, not automatically generated personalized itineraries. English source archives remain labeled as optional English reading. Core route, operational information, purchase help, sample pages and full PDF are localized.
- Fonts/colors/Polaroid layout retained. Noto Sans TC supplies missing Traditional Chinese glyphs; mobile product titles use balanced wrapping.

## Implementation

- `src/i18n/traditional.ts`: Taiwan word conversion and editorial title exceptions. Script conversion is not an independent factual source.
- `scripts/sync-traditional-catalogs.cjs`: explicit regeneration of Traditional catalog copies. It overwrites generated Hant entries from reviewed Hans; do not run after separate Hant editorial changes without reviewing the diff.
- `scripts/export-edition-locales.cjs` → `scripts/build-localized-editions.py` → `scripts/check-localized-editions.py`.
- PDF data shares route/operating copy with the website. Six v1.3 files remain under private `output/pdf`; only three preview images per language are public.
- Embedded fonts, ten PDF bookmarks, offline page links, external source/map targets, QR codes. Maps are geographic planning aids, not GPS or verified indoor passages.
- Hreflang uses `zh-Hans` and `zh-Hant`; existing `/zh` URLs remain unchanged.

## Verification evidence

- Commerce + locale regression: 28 passing cases, including exact bytes of all six downloads, invalid locale rejection, refund rejection, locale-preserving checkout, purchase deduplication.
- Route/navigation/matching: 12 passing cases.
- Companion: 533 passing cases across six languages; fixed Traditional title matching.
- PDF: all six parsed strictly; 10 pages/10 bookmarks each; operating hours/prices match web copy and external route/source targets agree across files. All 60 pages rendered; contact sheets reviewed, Traditional maps/transfers/alternatives inspected separately.
- Browser: Traditional late-start route transition, six-language selector, My Korea Lens three-title selection/result/save, product link, local-demo return/download and alternate language selection.
- Downloaded Traditional PDF exists in Downloads; local demo produces no real revenue.
- 390 × 844 browser viewport: no horizontal overflow or broken product images. Adjusted orphaned final title character; viewport restored afterward.
- Lint and production build passed. Production-candidate checks recorded separately in `tmp/locale-rollout/deployment-checks.json`.

## Limits kept explicit

- No new live charge or new GA4 DebugView purchase was performed in this language rollout. Provider verification and existing transaction deduplication stay in place.
- Actual iPhone offline opening was not repeated; browser download and embedded PDF navigation were checked. Prior physical-device checks remain historical evidence, not a new six-language device test.
- Entrances/indoor passages that were not field-verified remain labeled as unverified. Existing source dates were preserved; translation does not imply a new field visit.
- Some optional research archives and original source titles are English. No claim of universally perfect translation or AdSense approval.

## Taiwan title references

- https://www.netflix.com/tw/title/80180171 — 屍戰朝鮮
- https://www.netflix.com/tw/title/81697983 — 歡迎回到三達里
- https://www.netflix.com/tw/title/81365087 — 黑道律師文森佐
- https://www.netflix.com/tw/title/82024852 — 暴君的廚師

## Next

Review the public domain version after promotion, then resume the separate Google CMP display / consent / refusal / withdrawal verification. Do not mark CMP or AdSense review request completed by this language release.

## Published result

- Published 2026-09-22 to https://www.kspottravel.com/zh-hant/editions/old-seoul-on-screen
- Deployment: `dpl_CyRPDtJHUv5KXqB8ENrzUcG8CBVJ` (`k-spot-travel-v2-4bdc691kf-somins-projects-d79c4fb5.vercel.app`). Exact reviewed candidate promoted; no new live payment performed.
- Public browser confirmed translated product title, enabled Traditional PDF purchase CTA ($4.90), all six hreflang entries, `html lang=zh-Hant`, zero broken product images.
- All six candidate product routes and public Traditional sample returned 200; unsigned paid download returned 403; sitemap includes Traditional pages and script tags.
- Temporary mobile viewport reset after review.
