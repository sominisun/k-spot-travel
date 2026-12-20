import type { Locale } from "@/i18n/config";

export interface SpotDeepDive {
  metaTitle: string;
  metaDescription: string;
  checkedAt: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  sources: { title: string; url: string; publisher: string }[];
}

const DEEP_DIVES: Record<string, Partial<Record<Locale, SpotDeepDive>>> = {
  "aston-house-walkerhill": {
    en: {
      metaTitle: "Aston House Seoul (Grand Walkerhill) — Can You Visit?",
      metaDescription:
        "Aston House is the private banquet villa at Grand Walkerhill Seoul: the Queen of Tears wedding venue and where Hyun Bin and Son Ye-jin married. What it is, who can go in, and how to reach Walkerhill by free shuttle.",
      checkedAt: "2026-12-20",
      sections: [
        {
          heading: "What Aston House is",
          paragraphs: [
            "Aston House is a separate villa inside the Grand Walkerhill Seoul hotel estate in Gwangjin-gu, on the eastern edge of the city above the Han River (Hangang). Walkerhill describes it as a European-style mansion annex, designed by Wilson & Associates in a Jacobean style meant to recall a 17th-century British mansion, and uses it for weddings, meetings and family banquets.",
            "It is small by hotel-ballroom standards. Walkerhill's Korean venue page lists about 330 square metres of indoor banquet space and a 510 square metre garden in front of the house, plus four small banquet rooms, a private dining room and VIP suite rooms. The hotel's meetings pages give the guest range as 50 to 150; its English wedding page says 50 to 200. Treat either figure as a guide and confirm with the hotel.",
            "That scale is the point of the place: one party takes the house and the lawn, with the river behind. It is not a hotel wing with a lobby, a shop or a viewing deck that passers-by can use.",
          ],
        },
        {
          heading: "On screen: Queen of Tears and The World of the Married",
          paragraphs: [
            "The Korea Tourism Organization names Aston House as the wedding venue of Hong Hae-in (Kim Ji-won) and Baek Hyun-woo (Kim Soo-hyun) in tvN's Queen of Tears (2024), and Walkerhill's own newsroom confirms the wedding scene was shot here. Neither gives an episode number, so this page does not state one.",
            "The same Walkerhill article says the house also appears in JTBC's The World of the Married, dressed as the mansion of Chairman Yeo Byung-gyu. One building, two very different moods: a garden wedding in one drama, a chaebol residence in the other.",
            "You may see more titles attached to Aston House online. We list only the two that the hotel or the tourism board has named.",
          ],
        },
        {
          heading: "Real weddings held here",
          paragraphs: [
            "Aston House was known in Korea as a celebrity wedding venue long before the drama. These three are documented by news reports from the time:",
          ],
          list: [
            "Hyun Bin and Son Ye-jin, 31 March 2022. Asia Economy reported a 4 p.m. private ceremony, with security checking the guest list and vehicle numbers at the entrance.",
            "Bae Yong-joon and Park Soo-jin, 27 July 2015. Their agency announced the Aston House ceremony in advance through Yonhap.",
            "Kim Hee-sun and Park Ju-young, 19 October 2007, reported by Lady Kyunghyang.",
          ],
        },
        {
          heading: "Can you visit Aston House?",
          paragraphs: [
            "Not as a guaranteed sightseeing stop. The Korea Tourism Organization's note on the venue is direct: the building is for banquets, and you need a reservation to get in. Walkerhill publishes no visiting hours, ticket or tour for the house.",
            "Walkerhill's newsroom does suggest looking at the garden as it changes through the seasons, the exterior and taking photos, but it states no access conditions, and on an event day the house and lawn are in private use. The 2022 wedding shows how closely the entrance can be controlled.",
            "So plan on two rules. A room or restaurant booking at Walkerhill is not an Aston House booking. And if seeing the lawn is the only reason to cross the city, ask the hotel before you go: the number Walkerhill publishes for Aston House is 1670-0005 (extension 4, then 1; +82-2-1670-0005 from abroad). Ask whether the exterior can be viewed on your date.",
          ],
        },
        {
          heading: "What you can do at Walkerhill without an Aston House booking",
          paragraphs: [
            "If the house is closed to you, the estate still makes a reasonable half day. These are open to non-staying visitors according to Walkerhill's own pages; hours can change, so check before you travel.",
          ],
          list: [
            "The Pavilion, the lobby lounge of the Grand Walkerhill main building: coffee, tea, cocktails and light dishes, listed as open 09:00 to 21:00 all year.",
            "Pizza Hill, on the forested hill of the estate in a building by architect Kim Swoo Geun: 90-minute seatings between 11:30 and 22:00, last order 21:00. Reserve ahead.",
            "Myongwolgwan, a Korean beef charcoal grill with hanok rooms and a garden facing the river: lunch 12:00 to 15:00, dinner 17:30 to 21:00. Reserve ahead.",
            "Not open to day visitors: the River Park outdoor pool is a paid facility for in-house guests only.",
          ],
        },
        {
          heading: "Getting to Walkerhill by subway and free shuttle",
          paragraphs: [
            "Walkerhill runs a complimentary shuttle from two subway stations. The hotel lists it every 15 minutes, first bus 06:00 and last bus 23:30, with times counted from the Walkerhill end.",
          ],
          list: [
            "Gwangnaru Station (Line 5): cross the road in front of Exit 2 and turn left; the stop is near Gwangjin-gu Sports Center. About 8 minutes to the hotel.",
            "Gangbyeon Station (Line 2): leave by Exit 1 and go left, then head straight at the crosswalk toward Hyundai Apartment building 215. About 15 minutes to the hotel.",
            "The shuttle takes you to the hotel, not to Aston House. The villa sits on its own hill away from the main building, so agree the entrance and the meeting point with the hotel when you confirm access.",
          ],
        },
      ],
      sources: [
        { title: "Aston House meeting and banquet space", url: "https://www.walkerhill.com/en/convention/Meeting", publisher: "Walkerhill Hotels & Resorts" },
        { title: "Aston House facilities (Korean)", url: "https://www.walkerhill.com/kr/convention/Meeting", publisher: "Walkerhill Hotels & Resorts" },
        { title: "Grand Walkerhill Seoul weddings", url: "https://www.walkerhill.com/grandwalkerhillseoul/m/en/convention/Wedding", publisher: "Grand Walkerhill" },
        { title: "Family banquets: Aston House", url: "https://www.walkerhill.com/en/convention/Family", publisher: "Walkerhill Hotels & Resorts" },
        { title: "K-drama filming locations at Walkerhill (21 July 2026, Korean)", url: "https://www.walkerhillstory.com/26kdramawalkerhill/", publisher: "Walkerhill Newsroom" },
        { title: "Location, subway and complimentary shuttle", url: "https://www.walkerhill.com/grandwalkerhillseoul/m/en/Map", publisher: "Grand Walkerhill" },
        { title: "The Pavilion", url: "https://www.walkerhill.com/grandwalkerhillseoul/en/dining/ThePavilion", publisher: "Grand Walkerhill" },
        { title: "Pizza Hill", url: "https://www.walkerhill.com/vistawalkerhillseoul/en/dining/PizzaHill", publisher: "Walkerhill Hotels & Resorts" },
        { title: "Myongwolgwan", url: "https://www.walkerhill.com/vistawalkerhillseoul/en/dining/Myongwolgwan", publisher: "Walkerhill Hotels & Resorts" },
        { title: "River Park outdoor pool", url: "https://www.walkerhill.com/grandwalkerhillseoul/en/activity/Riverpark", publisher: "Grand Walkerhill" },
        { title: "Son Ye-jin and Hyun Bin wedding report (31 March 2022)", url: "https://www.asiae.co.kr/en/article/2022033117220340782", publisher: "Asia Economy" },
        { title: "Bae Yong-joon and Park Soo-jin wedding announcement (16 July 2015, Korean)", url: "https://kbmaeil.com/article/201507160135591", publisher: "Yonhap via Kyongbuk Maeil" },
        { title: "Kim Hee-sun wedding report (1 November 2007, Korean)", url: "https://lady.khan.co.kr/entertainment/article/10248", publisher: "Lady Kyunghyang" },
      ],
    },
  },
};

export function spotDeepDive(slug: string, locale: Locale): SpotDeepDive | undefined {
  return DEEP_DIVES[slug]?.[locale];
}
