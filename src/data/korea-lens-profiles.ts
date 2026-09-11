export type KoreaLensTheme =
  | "city"
  | "coast"
  | "community"
  | "craft"
  | "family"
  | "food"
  | "heritage"
  | "music"
  | "nostalgia"
  | "romance"
  | "society"
  | "work"
  | "youth";

export type KoreaLensMood =
  | "curious"
  | "energetic"
  | "healing"
  | "hopeful"
  | "intense"
  | "nostalgic"
  | "playful"
  | "reflective"
  | "romantic";

export type KoreaLensPace = "slow" | "balanced" | "energetic";

export type KoreaLensRegion =
  | "seoul"
  | "busan"
  | "jeju"
  | "incheon"
  | "gyeonggi"
  | "gangwon"
  | "jeolla"
  | "gyeongsang";

export interface KoreaLensProfile {
  slug: string;
  imageSlug: string;
  themes: KoreaLensTheme[];
  moods: KoreaLensMood[];
  pace: KoreaLensPace;
  regions: KoreaLensRegion[];
  note: { en: string; ko: string };
}

/**
 * Gate 3 content-tag schema. These are editorial tags, not inferred user traits.
 * Keeping them explicit makes matching deterministic and CMS-portable.
 */
export const KOREA_LENS_PROFILE_VERSION = 1;

export const KOREA_LENS_PROFILES: KoreaLensProfile[] = [
  {
    slug: "when-life-gives-you-tangerines",
    imageSlug: "seongsan-ilchulbong",
    themes: ["coast", "community", "work"],
    moods: ["reflective", "healing"],
    pace: "slow",
    regions: ["jeju"],
    note: {
      en: "Sea labor, island distance and the lives held together by one community.",
      ko: "바다의 노동, 섬의 거리, 공동체가 함께 지켜온 삶.",
    },
  },
  {
    slug: "culinary-class-wars",
    imageSlug: "gwangjang-market",
    themes: ["food", "craft", "city"],
    moods: ["curious", "energetic"],
    pace: "balanced",
    regions: ["seoul"],
    note: {
      en: "The skill behind the plate, from an open market to a booked table.",
      ko: "열린 시장부터 예약한 식탁까지, 한 접시 뒤에 있는 기술.",
    },
  },
  {
    slug: "squid-game",
    imageSlug: "seoul-forest-station",
    themes: ["city", "society", "community"],
    moods: ["intense", "reflective"],
    pace: "energetic",
    regions: ["seoul"],
    note: {
      en: "The ordinary working city beneath a high-stakes global story.",
      ko: "극단적인 이야기 아래에서 계속 움직이는 평범한 도시.",
    },
  },
  {
    slug: "kpop-demon-hunters",
    imageSlug: "coex-kpop-square",
    themes: ["music", "heritage", "city"],
    moods: ["playful", "energetic"],
    pace: "energetic",
    regions: ["seoul"],
    note: {
      en: "Pop spectacle, old symbols and the bright scale of contemporary Seoul.",
      ko: "팝의 스펙터클, 오래된 상징, 현대 서울의 선명한 스케일.",
    },
  },
  {
    slug: "queen-of-tears",
    imageSlug: "aston-house-walkerhill",
    themes: ["romance", "city", "family"],
    moods: ["romantic", "reflective"],
    pace: "balanced",
    regions: ["seoul", "gyeonggi"],
    note: {
      en: "Grand city polish set against intimate family choices.",
      ko: "화려한 도시의 표면과 가족 안에서 이루어지는 조용한 선택.",
    },
  },
  {
    slug: "lovely-runner",
    imageSlug: "hwaseomun-pedestrian-bridge",
    themes: ["romance", "youth", "nostalgia"],
    moods: ["romantic", "playful"],
    pace: "balanced",
    regions: ["gyeonggi"],
    note: {
      en: "Youthful streets, remembered time and a day-trip kind of romance.",
      ko: "청춘의 거리, 되돌아보는 시간, 하루 여행 같은 로맨스.",
    },
  },
  {
    slug: "welcome-to-samdal-ri",
    imageSlug: "hero-jeju",
    themes: ["coast", "community", "family"],
    moods: ["healing", "reflective"],
    pace: "slow",
    regions: ["jeju"],
    note: {
      en: "A return home through wind, village ties and the pace of the island.",
      ko: "바람과 마을의 관계, 섬의 속도를 따라 돌아가는 고향.",
    },
  },
  {
    slug: "our-blues",
    imageSlug: "geumneung-beach",
    themes: ["coast", "community", "family"],
    moods: ["reflective", "healing"],
    pace: "slow",
    regions: ["jeju"],
    note: {
      en: "Several lives sharing one sea, one market and unfinished conversations.",
      ko: "하나의 바다와 시장, 끝나지 않은 대화를 나누는 여러 삶.",
    },
  },
  {
    slug: "goblin",
    imageSlug: "woljeongsa-fir-forest",
    themes: ["romance", "heritage", "coast"],
    moods: ["romantic", "nostalgic"],
    pace: "balanced",
    regions: ["gangwon", "seoul"],
    note: {
      en: "A poetic coast balanced with palace walls and winter memory.",
      ko: "시적인 해안과 궁궐 담장, 겨울의 기억이 만나는 장면.",
    },
  },
  {
    slug: "itaewon-class",
    imageSlug: "itaewon-street",
    themes: ["city", "youth", "food"],
    moods: ["energetic", "hopeful"],
    pace: "energetic",
    regions: ["seoul"],
    note: {
      en: "Independent food streets, steep climbs and a city built through ambition.",
      ko: "독립적인 음식 거리, 가파른 언덕, 야망으로 쌓아 올린 도시.",
    },
  },
  {
    slug: "hometown-cha-cha-cha",
    imageSlug: "cheongha-market",
    themes: ["coast", "community", "romance"],
    moods: ["healing", "romantic"],
    pace: "slow",
    regions: ["gyeongsang"],
    note: {
      en: "A harbor-town rhythm where errands, neighbors and romance overlap.",
      ko: "심부름과 이웃, 로맨스가 겹쳐지는 항구 마을의 리듬.",
    },
  },
  {
    slug: "twenty-five-twenty-one",
    imageSlug: "hanbyeok-tunnel",
    themes: ["youth", "nostalgia", "city"],
    moods: ["nostalgic", "hopeful"],
    pace: "balanced",
    regions: ["jeolla"],
    note: {
      en: "Youth, movement and the streets that make memory feel close again.",
      ko: "청춘과 움직임, 기억을 다시 가까이 데려오는 거리.",
    },
  },
];
