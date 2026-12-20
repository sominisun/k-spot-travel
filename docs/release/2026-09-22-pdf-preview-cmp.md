# PDF opening and CMP verification — 2026-09-22

## PDF delivery and Traditional Chinese

- All six v1.3 PDFs pass strict parsing, ten-page checks, operational-fact checks and shared link checks with `scripts/check-localized-editions.py`.
- Copied the six PDFs without modification to `/Users/so/Downloads/K-SPOT-PDF-v1.3`; SHA-256 equality checked for every copy.
- Opened all six in macOS Preview. Preview's Window menu lists en, es, ja, ko, zh-hant and zh, each at page 1 of 10. Traditional text was read in the native document.
- The prior conversation artifact preview failure is not reproduced by the native PDF viewer. Its exact application-side cause remains unknown; do not claim corrupt PDFs or fixed Codex preview infrastructure.
- Production `/zh-hant/editions/old-seoul-on-screen` shows the Traditional heading, Traditional PDF purchase button, six-language inclusion, translated Plan B and sample images, Taiwan/Hong Kong terminology note.
- The PDF selector selects prebuilt independent files. The current page language is the initial selection. The download endpoint validates purchase access and selects the allowlisted file; it does not translate English at download time. All files share the same itinerary and layout base.

## CMP change and deployment

Deployment: `dpl_6KE4L3g6KQ8G7nF5wDSLMub3ECXf`
Candidate: https://k-spot-travel-v2-832d0bysx-somins-projects-d79c4fb5.vercel.app
Promoted to production after build and candidate guide HTTP 200 checks.

- Removed the independently injected Funding Choices/ad-block-recovery loader and artificial googlefcPresent marker.
- Load the official AdSense tag on allowlisted editorial pages with ad requests paused before insertion. Consent is no longer a prerequisite for loading the tag that starts the consent interface.
- Ad requests resume only when the ads enable switch, page eligibility and affirmative consent all permit it. The ads enable switch remains off.
- Only mark the CMP ready after its callback reports `cmpStatus: loaded` (not merely because a stub API exists).
- Regression checks cover pause-before-insertion, disabled ads despite consent, eligible pages, duplicate insertion, script failure/retry and route cleanup.
- `npm run lint`, production webpack build, `check-cmp-bootstrap.cjs`, and `check-adsense-preparation.mjs` pass.

## Live results — incomplete

- AdSense UI: K-SPOT European regulations message is published, English plus 31 languages, Consent / Do not consent / Manage options present. Existing Google account settings were not changed.
- AdSense UI: domain ownership verified; ads.txt status approved; site approval status still needs review.
- Before change, forced test on the eligible airport guide loaded googlefcInactive; no actual message.
- After change, official AdSense tag and its show_ads_impl child load; Chrome Network shows child response 200. Neither Chrome nor the in-app browser shows the actual European message, even on the official forced-test URL.
- Therefore actual Google CMP accept/reject/revocation are NOT verified. Synthetic consent gating tests are not evidence of live CMP success.
- No review submission as of this report. Asked the user whether to retain their CMP-first order or request review with ads disabled. Google's official application flow permits choosing a CMP after requesting review. Do not assert that approval status is the proven cause of this site's missing message.

## Official references

- https://support.google.com/adsense/answer/14660912?hl=en
- https://support.google.com/adsense/answer/10924669?hl=en
- https://support.google.com/adsense/answer/7670312?hl=en
- https://support.google.com/adsense/answer/7584263?hl=en
- https://support.google.com/adsense/answer/10959060?hl=en

## Follow-up: user requires CMP verification before review

The user explicitly selected this order: actual CMP display → accept/reject/revoke verification → AdSense review request. Review remains unsubmitted.

Rechecked on 2026-09-22:

- Chrome and the in-app browser both load the eligible production airport guide with `?fc=alwaysshow&fctype=gdpr`, but show no Google consent dialog.
- The production DOM contains the correct single publisher's standard AdSense tag and the loaded `show_ads_impl` child, but no Funding Choices script or message frame.
- HTTP response and page metadata have no restrictive Referrer-Policy or CSP. Google documents the browser's default strict-origin-when-cross-origin policy as sufficient.
- AdSense UI still shows the K-SPOT message as published and assigned to kspottravel.com, with Consent, Do not consent and Manage options enabled. Site review status remains needs review.
- A public HTTP diagnostic request to Google's message loader, with the K-SPOT origin as referrer and the official forced-preview parameters, returned a script containing K-SPOT's site configuration and privacy-policy URL. This establishes that a message configuration exists; it does not establish live rendering or saved consent.
- An isolated localhost comparison of the standard tag with and without pauseAdRequests did not show a CMP in either case. The unpaused variant issued a Google ad/config request; the paused variant did not. Localhost is not the published message's domain, so this test cannot identify the production root cause. The unpaused variant was closed; production remained paused throughout.
- An isolated direct-loader diagnostic returned googlefcInactive on localhost. It is not a supported production replacement and was not deployed.
- No production source, account settings or deployment changed in this follow-up. Do not label the issue fixed, assert that approval is the proven cause, or count local/mocked tests as live consent validation.

### Current result

| Check | Result |
| --- | --- |
| Message published / correct publisher and site | Confirmed |
| Standard tag on eligible production page | Confirmed |
| Actual Google message visible | Failed |
| Accept stored and applied | Not tested: message unavailable |
| Reject stored and applied | Not tested: message unavailable |
| Revoke stored consent | Not tested: message unavailable |
| Review submitted | No: user prerequisite not met |

### Support inquiry draft — not sent

Our AdSense publisher ID is pub-3903283205758156. The European regulations message for kspottravel.com is published and has Consent, Do not consent and Manage options enabled. The site is verified, ads.txt is authorized, and its site status is Needs review. We want to validate actual consent behavior before requesting review.

Reproduction URL: https://www.kspottravel.com/en/guide/airport-to-seoul?fc=alwaysshow&fctype=gdpr

The matching standard adsbygoogle.js tag and show_ads_impl load, but no Funding Choices message loader or dialog appears in Chrome or a second browser. There is no restrictive Referrer-Policy/CSP. Ad requests are intentionally paused and visible advertising is disabled while consent is unverified.

Please confirm whether a published Google CMP can initialize on this domain before site approval while pauseAdRequests=1. If so, what supported initialization configuration is required? If approval is required, please confirm that restriction and the supported way to validate consent before ad serving. We have not substituted an ad-block-recovery loader or enabled ads as a workaround.

## Google contact attempt — 2026-09-22

Latest user boundary: confirm this account's CMP display conditions with Google; stop before submitting the AdSense review request.

- Followed the signed-in AdSense Help → Contact us flow through issue classification, resources and contact options.
- This account's available contact options showed no email/chat; the community option was marked unavailable. The language selector offered Korean only, including after expanding all languages. This is an observed UI limitation, not a confirmed reason for the CMP failure.
- Sent a Korean technical report through AdSense's **Send feedback** facility. The report identified the public publisher ID and domain, the forced-preview reproduction URL, published message/site status, tag loading evidence and paused ad requests. It asked whether approval or `pauseAdRequests=1` restricts initialization and requested the supported ad-free validation method.
- No screenshots, page HTML, credentials or files attached; the optional email-news checkbox was left unchecked. The form's account/system data disclosure was inspected before submission.
- Google visibly confirmed: **“신고가 제출되었습니다. 감사합니다”**. No support case number or technical answer was supplied. Feedback submission is not a staffed support case and does not guarantee a reply.
- No production code, CMP settings or advertising enablement changed. AdSense review was not requested.

### Remaining completion conditions

1. Obtain an authoritative answer or reproducible supported configuration for this account/domain's CMP display conditions.
2. Show the actual published CMP on the production site.
3. Verify accept/reject/revoke and persistence against actual Google consent state; keep ad serving disabled unless separately authorized.
4. Record readiness and stop **before** the AdSense review request.

Current result remains **incomplete**: technical report submitted, but account-specific condition unconfirmed and actual consent actions unverified. Do not equate the feedback receipt with CMP completion or promise a Google reply.

Support-options reference: https://support.google.com/adsense/answer/2581949?hl=ko

## Review requested with ads disabled — 2026-09-22 21:55 KST

The user changed the previous stop-before-review instruction and authorized: request review with ads disabled → validate CMP during review → enable ads only after both approval and CMP verification.

- Read current Vercel production environment through the CLI using a temporary file that was deleted immediately. `NEXT_PUBLIC_ADSENSE_ENABLED` is absent; the existing implementation enables ads only for the exact value `true`, so this setting is disabled. No environment values were modified and no unrelated values were printed.
- Ran `node scripts/check-cmp-bootstrap.cjs`: PASS, including disabled advertising despite affirmative consent, pause before insertion, retry and cleanup.
- Submitted **검토 요청** for **kspottravel.com** only.
- The site's detail panel changed to **준비 중**, **사이트의 광고 게재 가능 여부 검토 중**, and **리뷰가 요청됨**. This confirms submission, not approval. The background list initially retained its pre-submission row; the updated detail panel is the receipt evidence.
- Reopened the production airport guide with the official forced-preview parameters. The standard tag and `show_ads_impl` loaded. No Google CMP dialog/frame or advertising privacy button appeared.
- The DOM contained one Google-inserted `adsbygoogle-noablate` element with `display:none` and a 0×0 host; no iframe or visible advertising was present. Do not describe that hidden element as a rendered ad or as a successful CMP test.
- No production code, deployment, account CMP configuration or advertising switch changed in this turn.

Current state: **AdSense review submitted; awaiting Google review. CMP actual display and accept/reject/revoke remain unverified. Advertising remains disabled.** Google feedback sent earlier is not a support answer; do not assert that approval will necessarily resolve display. No automatic monitoring was scheduled.

## Same-domain minimal comparison completed

See `docs/release/2026-09-22-cmp-same-domain-isolation.md`. Three paused static variants on the actual production domain, the existing application and an independent browser all loaded Google's standard tag but no Funding Choices/TCF API. This excludes React/application consent logic as a necessary cause; account/domain eligibility versus paused initialization remains unresolved. The temporary deployment was restored to the original operating deployment, public pages returned 200 and diagnostic paths returned 404. Advertising remains disabled and actual consent validation is still incomplete.
