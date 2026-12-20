# CMP same-domain isolation — 2026-09-22

## Scope and result

The user authorized option 1: compare a minimal configuration on the registered production domain against the existing application, keeping advertising disabled.

**Comparison completed; CMP not fixed.** The missing message is reproducible without Next.js/React, the site's analytics consent banner, content eligibility checks or application consent callbacks. This rules out those components as necessary causes of the observed failure. It does not prove a Google outage, an approval prerequisite or a pauseAdRequests incompatibility.

AdSense review had already been requested separately. Do not conflate the diagnostic result with approval or successful consent verification.

## Deployment and controls

- Original operating deployment: `dpl_6KE4L3g6KQ8G7nF5wDSLMub3ECXf` / `https://k-spot-travel-v2-832d0bysx-somins-projects-d79c4fb5.vercel.app`.
- Diagnostic deployment: `dpl_GDd34gg2wuRTg1B1iapCbaYgkTBZ` / `https://k-spot-travel-v2-o6falm6tv-somins-projects-d79c4fb5.vercel.app`.
- Reused the previous deployment's staging source and added only three static HTML files. CLI upload was 13.1 KB. Explicit build/runtime `NEXT_PUBLIC_ADSENSE_ENABLED=false` overrides applied to the temporary candidate.
- Production webpack build and TypeScript checks passed; 865 pages generated. Candidate checked using authenticated `vercel curl`, then temporarily promoted for same-domain inspection.
- Test pages used `noindex,nofollow,noarchive`; no navigation or sitemap links were added. HTTP checks confirmed the correct static pages, no Next.js bundles, and no restrictive CSP or Referrer-Policy headers.
- Each test sets `pauseAdRequests=1` before the standard publisher tag. No ad units, `adsbygoogle.push` calls, unpause calls, Analytics scripts or artificial Google presence markers are added.
- The Google tag replaces `pauseAdRequests` with a setter-only property. Reading that property back as undefined is **not evidence that ads resumed**. Diagnostic output explicitly distinguishes initial assignment from readability.
- Diagnostics show only coarse API state and resource names, not cookies, full consent strings or stored traveler data. Output stays in the page.

## Actual comparison

All production diagnostic URLs used `https://www.kspottravel.com` plus the path below and `?fc=alwaysshow&fctype=gdpr`.

| Case | Path | Standard tag + implementation | TCF API / ready callback | CMP script / frame |
| --- | --- | --- | --- | --- |
| Plain HTML parser tag, no googlefc stub | `/cmp-plain-20260922.html` | Loaded | Absent | Absent |
| Parser tag + official CONSENT_API_READY callback | `/cmp-callback-20260922.html` | Loaded | Absent / not fired | Absent |
| Dynamic tag on DOMContentLoaded + same callback | `/cmp-dynamic-20260922.html` | Loaded | Absent / not fired | Absent |
| Existing production application | `/en/guide/airport-to-seoul` | Loaded | No visible CMP entrypoint | Absent |
| Plain HTML in independent in-app browser | `/cmp-plain-20260922.html` | Loaded | Absent | Absent |

Chrome observations: all three variants remained unchanged at the 45-second snapshot. The plain variant was checked again at 114 seconds: no TCF API, no googlefc object, no revocation API, no frame; standard tag load event succeeded. No error/warning entries were captured in that tab. The independent browser reproduced the missing API and frame at 36 seconds.

Observed Google resources were the standard `adsbygoogle.js` and `show_ads_impl_fy2021.js`. No Funding Choices resource appeared. The existing application contained only Google's hidden 0×0 `adsbygoogle-noablate` element, with no ad iframe or visible ad.

## Interpretation and next decision

The stall occurs **after the standard Google tag/implementation loads but before Funding Choices/TCF initialization**. It is not solely an application rendering or dynamic-script insertion issue.

Still unresolved:

- Whether the account/domain's server-side configuration or review status restricts CMP initialization.
- Whether the current Google implementation's paused ad-request path prevents the configuration step needed for CMP startup.
- A browser-independent network/region factor is not fully ruled out; two browsers shared the same network. No cleared-storage or EEA-network claim is made.

We did not unpause production requests as an experiment, bypass Google's configuration with an internal loader, or count a preview/mocked interface as live consent verification. Existing paused request tests pass, but actual accept/reject/revoke remain untested because the interface is absent.

The next useful evidence must address the remaining Google initialization conditions; repeating React/CSS changes or the same page reload cannot settle them. If an independently initialized Google-certified CMP is selected later, evaluate its language coverage/cost and test consent before enabling advertising. No CMP replacement was installed in this task.

## References and reproduction

- Generator: `scripts/build-cmp-diagnostic.mjs` (requires an explicit dedicated output directory; does not publish automatically).
- https://developers.google.com/funding-choices/fc-api-docs
- https://support.google.com/adsense/answer/14660912?hl=en
- https://support.google.com/adsense/answer/7670312?hl=en

## Cleanup

The original deployment `dpl_6KE4L3g6KQ8G7nF5wDSLMub3ECXf` was successfully restored using `vercel promote` after evidence collection. Final public HTTP checks confirmed:

- `/en`, `/en/guide/airport-to-seoul`, `/zh-hant/editions/old-seoul-on-screen`: HTTP 200.
- All three temporary diagnostic paths: HTTP 404.
- Temporary files removed from the deployment staging directory; diagnostic browser tabs closed.
- Generator syntax and ESLint checks passed. The generator and this report are retained locally for reproducibility; application behavior remains unchanged.
