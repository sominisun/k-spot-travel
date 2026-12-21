// Legal & about page content, per locale. EN is the canonical source;
// {shows}/{spots} tokens are replaced with live counts at render time.
export interface LegalL10n {
  about: {
    /** paragraph 1 — starts after the bolded slogan; supports {shows}/{spots} */
    p1: string;
    p2: string;
    policyTitle: string;
    bullets: { b: string; t: string }[];
    contactLead: string;
    editor?: { name: string; note: string; bio: string; updatedLabel: string; updated: string };
    method?: { title: string; steps: { b: string; t: string }[] };
  };
  /** Search-result descriptions for the trust pages; other locales fall back to the site description. */
  descriptions?: { about: string; contact: string; privacy: string; terms: string };
  contact: {
    rows: { title: string; body?: string; note: string }[];
    outro1: string;
    outro2: string;
    outroLinkLabel: string;
  };
  effectiveLabel: string;
  privacy: { h: string; ps: string[] }[];
  terms: { h: string; ps: string[] }[];
  /** rendered under privacy/terms in non-EN locales; empty for EN */
  prevailNote: string;
}

export const en: LegalL10n = {
  about: {
    p1: "K-SPOT Travel is an independent guide for people whose interest in Korea began with a drama, film or show. Explore {shows} titles and {spots} places, then compare a visit by time, budget, transport and weather. A place in our catalog is not automatically a confirmed filming location.",
    p2: "My Korea Lens helps you choose and save a trip for free. Trip Edition is a separate, one-time PDF purchase for offline reference; it is not a booking or a custom itinerary. Paid products and affiliate links can support this work.",
    policyTitle: "Our verification policy",
    bullets: [
      { b: "Locations:", t: "Korea Lens separates source-supported filming locations, places connected to a story and editorial route pairings. Check each guide’s evidence and access notes. Online source checks do not mean we visited the site; entrance positions, walking times and access remain unconfirmed where marked." },
      { b: "Freshness:", t: "A source-check date describes the information reviewed at that time, not a live availability check. We do not promise a quarterly review of every page. Before travelling, use the linked official source to confirm hours, closures and reservations. Send corrections with the page URL through Contact." },
      { b: "Images:", t: "Travel photos are sourced from collections such as Wikimedia Commons and Korea Tourism Organization material with stated reuse terms. Follow the credit and source link for each photo’s author and license. A licensed photograph is not evidence of a K-SPOT field visit, and it may show the wider site rather than its exact entrance." },
      { b: "Independence:", t: "we are not affiliated with any streaming platform or production company. Affiliate links never change what we recommend — picks are editorial first, monetized second." },
    ],
    contactLead: "Questions, corrections, partnerships:",
    editor: {
      name: "Min Seo",
      note: "pen name",
      bio: "Min Seo is the pen name of the editor who runs K-SPOT Travel alone. Every location is checked against official sources before it is published, and places not yet visited in person are marked as such.",
      updatedLabel: "Last updated",
      updated: "2026-12-21",
    },
    method: {
      title: "How we make this guide",
      steps: [
        { b: "Start from a source.", t: "A place enters the catalog only with a source we can link: the production or platform’s own material, Korea Tourism Organization, Visit Seoul, a city or county office, or the venue operator. Each page lists what it relied on and when it was checked." },
        { b: "Say when sources disagree.", t: "Official sources sometimes name different places for the same scene. When that happens we show both and say that we could not settle it." },
        { b: "Credit every photo.", t: "Photos come from Wikimedia Commons and Korea Tourism Organization collections under stated licences, with the author and licence beside each one. We do not use drama stills or posters." },
        { b: "Use AI as a tool, not a source.", t: "AI tools help draft, edit and translate the text. The editor decides what is published, and addresses, fares, hours and filming evidence are checked against the linked sources." },
      ],
    },
  },
  descriptions: {
    about: "Who makes K-SPOT Travel, how filming locations are checked against official sources, how photos are credited and how the site is funded.",
    contact: "Contact the K-SPOT Travel editor: send a correction with the page URL, get help with a Trip Edition purchase, or ask about partnerships.",
    privacy: "How K-SPOT Travel handles analytics consent, guide-search messages, Trip Edition payments and advertising cookies.",
    terms: "Terms for using K-SPOT Travel: what the guides do and do not promise, Trip Edition purchases and refunds, affiliate links and photo licences.",
  },
  contact: {
    rows: [
      { title: "Email the editor", note: "Corrections, purchase support, partnerships and press. One editor reviews messages; response times vary. For a same-day visit or reservation, contact the venue directly." },
      { title: "Community", body: "Discord invitation", note: "Shown only while an active community invitation is configured." },
      { title: "K-SPOT Companion", body: "The guide-search bar, bottom-right", note: "Searches our published guides, with AI assistance when enabled. It does not check live availability or send a support request to the editor." },
    ],
    outro1: "For a correction, use a page’s",
    outro2: "link where available, or email us with the page URL, what changed and a source or visit date. Opening an email link does not send a message; send it from your mail app.",
    outroLinkLabel: "Our verification policy →",
  },
  effectiveLabel: "Effective",
  privacy: [
    {
      h: "What we collect",
      ps: [
        "Analytics: after consent, Google Analytics receives page views and interaction events such as selections, saves, map opens and purchase confirmations, with relevant page, item or transaction identifiers. Hosting providers also process technical request data to serve and protect the site.",
        "Aggregate visit statistics: Vercel Web Analytics counts page views without third-party cookies. It runs unless you choose Decline analytics, so it also counts visits where no choice was made. It records the page address, referrer, approximate location (country, region, city), device type, operating system and browser. Visits are told apart by a hash of the request, which is discarded after 24 hours.",
        "K-SPOT Companion: sending a question sends recent chat messages, the current page, saved item identifiers and My Korea Lens selections/result to our server. Questions, replies and submitted feedback may be recorded for support and answer review, and sent to an operator notification channel when configured. No account is required, but messages are not guaranteed anonymous. Do not enter personal or payment details.",
        "Local storage keeps your saved places, stamps, cookie choice and My Korea Lens result in this browser. These are not automatically synced to an account or another device. Using Companion sends the relevant saved context described above; consenting to analytics also allows interaction events. Clearing the browser does not delete records already sent to a server.",
        "Email addresses: only when you explicitly use a configured contact or newsletter form, or complete a Trip Edition purchase. They are used only for the stated reply, subscription or order purpose.",
        "Payments: processed entirely by our merchant of record (Creem). We never see or store card numbers; we receive only order confirmation and the email needed to deliver your purchase.",
      ],
    },
    {
      h: "Cookies and advertising",
      ps: [
        "Analytics cookies load only after your choice in Cookie settings. Advertising uses a separate Google consent message when configured; use Advertising privacy in the footer to review or withdraw that choice. Google’s advertising script loads on every page so that its consent message can run, and ad requests stay paused until the conditions here are met. Where consent is required and cannot be confirmed, this site does not request ads.",
        "Once the site is approved for Google AdSense, Google and its partners may use advertising cookies on eligible editorial pages. Ads stay off the home hero, My Korea Lens, Trip Edition, checkout, purchase delivery and safety-critical information. You can also manage personalized advertising at adssettings.google.com.",
      ],
    },
    {
      h: "Sharing",
      ps: [
        "We do not sell personal data. Depending on the feature used, providers include Vercel (hosting), Creem (payments), Resend (configured forms and email), Discord (configured operator notifications) and Google (consented analytics and, when enabled, ads). If AI-assisted Companion is enabled, Anthropic processes recent chat messages and resolved page/saved-Lens context to generate a reply. External map, booking and affiliate links use the destination’s policies after you open them.",
      ],
    },
    {
      h: "Your rights",
      ps: [
        "EU/EEA (GDPR), UK and California (CCPA) visitors may request access, correction or deletion of any personal data we hold (in practice: your email and any chat message you identify). Local-storage data can be cleared instantly from your own browser settings.",
        "Requests: {email} — answered within 30 days.",
      ],
    },
    {
      h: "Retention & children",
      ps: [
        "Chat and contact records may remain in server logs and configured notification or email services. A fixed automatic deletion schedule is not currently implemented; we do not promise deletion after 12 months. To request deletion of a message we hold, contact {email} with its approximate date and enough detail to locate it. Provider-held and purchase records are subject to the providers’ retention requirements.",
        "The site is not directed at children under 13 and we do not knowingly collect their data.",
      ],
    },
  ],
  terms: [
    {
      h: "1. What this site is",
      ps: [
        "K-SPOT Travel is an independent editorial travel guide and trip-planning tool. We are not a travel agency, tour operator or booking platform; bookings you make through partner links are contracts between you and those partners.",
        "We are not affiliated with, endorsed by or sponsored by Netflix, The Walt Disney Company, Apple, or any broadcaster or production company. Show titles are referenced for identification and commentary only. We do not host or reproduce copyrighted footage, stills or posters.",
      ],
    },
    {
      h: "2. Accuracy — best effort, not guarantee",
      ps: [
        "Travel information changes. Source links and review dates, where provided, describe an online check rather than a field visit or live availability. We do not guarantee a fixed recheck schedule. Confirm opening days, access, prices and reservations with the venue before travelling; routes and time estimates are planning guidance, not a guarantee. To the fullest extent permitted by law, we are not liable for losses arising from outdated or inaccurate information.",
      ],
    },
    {
      h: "3. Paid product: Trip Edition",
      ps: [
        "K-SPOT Trip Edition 01 — Old Seoul on Screen ($4.90 one-time) is a digital PDF sold through our merchant of record, Creem, which handles payment, applicable taxes and receipts. The current price is shown on the Pricing page before checkout.",
        "Refunds: the Trip Edition is refundable within 14 days of purchase if the PDF has not been downloaded or delivered. Contact us with the order email to process a refund.",
        "The edition is an editorial travel tool, not professional advice. Recheck opening days, restrictions and other time-sensitive details before travel.",
      ],
    },
    {
      h: "4. Affiliate disclosure",
      ps: [
        "Some outbound links (including Klook, Trazy, Olive Young Global, StyleKorean, YesStyle and accommodation partners) are affiliate links. Booking through them may earn us a commission at no additional cost to you. Editorial picks are chosen before, and independently of, monetization.",
      ],
    },
    {
      h: "5. Your content",
      ps: [
        "By submitting photos or reports through the contact channel for spot pages, you confirm you took or own the content and grant us a non-exclusive license to publish it on this site with credit to you. You can withdraw permission any time and we will remove it.",
      ],
    },
    {
      h: "6. Acceptable use & IP",
      ps: [
        "Don't scrape the site wholesale, misrepresent it as your own, or use it for unlawful purposes. Our original text, database curation and design are protected; short quotations with a link are always welcome.",
        "Photographs retain the rights and reuse terms stated in their individual credits, including Creative Commons, public-domain and KOGL terms where applicable. Those terms, not this site’s terms, govern reuse of the photographs.",
      ],
    },
    {
      h: "7. Changes & contact",
      ps: [
        "We may update these terms as the service evolves; material changes will be dated at the top of this page. Questions: use the contact page on this site.",
      ],
    },
  ],
  prevailNote: "",
};
