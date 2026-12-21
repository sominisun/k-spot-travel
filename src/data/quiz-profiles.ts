export type QuizTrait =
  | "heritage" | "coast" | "city" | "nature"
  | "slow" | "balanced" | "packed"
  | "street" | "fine" | "casual" | "home"
  | "spring" | "summer" | "autumn" | "winter"
  | "photo" | "beauty" | "foodie" | "feels";

/** Editorial trait profiles for matchable shows + their best route. */
export const QUIZ_PROFILES: { slug: string; title: string; traits: QuizTrait[]; route: string }[] = [
  { slug: "when-life-gives-you-tangerines", title: "When Life Gives You Tangerines", traits: ["coast", "slow", "home", "spring", "feels", "nature"], route: "jeju-tangerines-trail" },
  { slug: "goblin", title: "Guardian: The Lonely and Great God", traits: ["heritage", "slow", "winter", "feels", "photo"], route: "gangwon-goblin-coast" },
  { slug: "queen-of-tears", title: "Queen of Tears", traits: ["city", "balanced", "fine", "autumn", "beauty"], route: "seoul-trending-now" },
  { slug: "culinary-class-wars", title: "Culinary Class Wars", traits: ["city", "packed", "fine", "foodie", "street"], route: "foodie-seoul-culinary-class-wars" },
  { slug: "itaewon-class", title: "Itaewon Class", traits: ["city", "packed", "casual", "summer", "street"], route: "seoul-kdrama-classics" },
  { slug: "hometown-cha-cha-cha", title: "Hometown Cha-Cha-Cha", traits: ["coast", "slow", "home", "summer", "feels", "nature"], route: "jeju-healing-dramas" },
  { slug: "twenty-five-twenty-one", title: "Twenty-Five Twenty-One", traits: ["heritage", "balanced", "street", "spring", "feels", "photo"], route: "suwon-and-gapyeong-day-trips" },
  { slug: "squid-game", title: "Squid Game", traits: ["city", "packed", "street", "photo", "casual"], route: "seoul-trending-now" },
  { slug: "our-blues", title: "Our Blues", traits: ["coast", "slow", "home", "nature", "feels"], route: "jeju-healing-dramas" },
  { slug: "pachinko", title: "Pachinko", traits: ["coast", "balanced", "home", "autumn", "feels", "heritage"], route: "first-timer-everything" },
  { slug: "lovely-runner", title: "Lovely Runner", traits: ["heritage", "balanced", "casual", "spring", "photo", "feels"], route: "suwon-and-gapyeong-day-trips" },
  { slug: "kpop-demon-hunters", title: "KPop Demon Hunters", traits: ["city", "packed", "street", "photo", "beauty"], route: "seoul-trending-now" },
];

export const QUIZ_TRAIT_LABELS: Record<QuizTrait, string> = {
  heritage: "palaces and old streets", coast: "coast", city: "city", nature: "nature",
  slow: "slow pace", balanced: "balanced pace", packed: "packed days",
  street: "street food", fine: "fine dining", casual: "casual meals", home: "home-style cooking",
  spring: "spring", summer: "summer", autumn: "autumn", winter: "winter",
  photo: "photos", beauty: "K-beauty", foodie: "food-led", feels: "quiet, emotional places",
};
