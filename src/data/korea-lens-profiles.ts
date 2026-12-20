import screenExpansion from "./screen-travel-expansion.json";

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
  | "chungcheong"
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
  { slug: "bts-arirang", imageSlug: "gwanghwamun-square", themes: ["music", "city", "heritage"], moods: ["energetic", "curious"], pace: "balanced", regions: ["seoul"], note: { en: "Gwanghwamun Square from street level and the museum roof.", ko: "광화문광장과 대한민국역사박물관 옥상에서 만나는 서울." } },
  { slug: "perfect-crown", imageSlug: "awon-hanok", themes: ["romance", "heritage", "craft"], moods: ["romantic", "reflective"], pace: "slow", regions: ["jeolla"], note: { en: "Awon and Oseong Hanok Village from Jeonju.", ko: "전주에서 출발하는 아원고택과 오성한옥마을 산책." } },
  { slug: "moving", imageSlug: "bulgwangcheon-stream", themes: ["family", "community", "city"], moods: ["reflective", "healing"], pace: "slow", regions: ["seoul"], note: { en: "Choose one everyday Seoul neighborhood, with its own station return and transparent budget.", ko: "일상 속 서울 한 동네를 고르고, 같은 역으로 돌아오는 길과 예산까지 확인하세요." } },
  { slug: "pachinko", imageSlug: "sunshine-studio", themes: ["family", "heritage", "craft"], moods: ["reflective", "nostalgic"], pace: "balanced", regions: ["chungcheong"], note: { en: "A Nonsan period-set visit with a named Pachinko connection, return rail and local transfer budget.", ko: "파친코 양복점과 연결되는 논산 시대극 세트 방문. 왕복 열차와 현지 이동 예산을 먼저 준비합니다." } },
  { slug: "vincenzo", imageSlug: "sewoon-sangga", themes: ["community", "city", "society"], moods: ["curious", "intense"], pace: "balanced", regions: ["seoul"], note: { en: "The confirmed Geumga exterior and an optional local market meal, with a shorter return.", ko: "실제 금가프라자 외관과 선택 가능한 시장 식사, 짧게 돌아오는 대안." } },
  { slug: "winter-sonata", imageSlug: "nami-island", themes: ["romance", "nostalgia"], moods: ["romantic", "nostalgic"], pace: "slow", regions: ["gangwon"], note: { en: "Nami’s tree lanes, a meal and a planned return ferry; keep the island separate from Yongpyong.", ko: "남이섬 가로수길과 식사, 돌아오는 배까지. 용평은 별도의 여행으로 구분합니다." } },
  ...screenExpansion.works.map((work) => ({ slug: work.slug, imageSlug: work.spotSlugs[0], themes: work.themes, moods: work.moods, pace: work.pace, regions: work.regions, note: { en: work.whyVisit, ko: work.noteKo } })) as KoreaLensProfile[],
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
