import type { TravelRoute } from "../lib/types";

export const routes: TravelRoute[] = [
  {
    "slug": "seoul-kdrama-classics",
    "title": "Seoul K-Drama Classics",
    "tagline": "Three days linking palace walls, markets and hillside views. Each place separates screen evidence from cultural context.",
    "city": "Seoul",
    "days": 3,
    "budgetUSD": [
      120,
      220
    ],
    "bestFor": [
      "First visit",
      "Classic dramas",
      "Walkable days"
    ],
    "showSlugs": [
      "goblin",
      "itaewon-class",
      "queen-of-tears",
      "kpop-demon-hunters"
    ],
    "dayPlans": [
      {
        "day": 1,
        "theme": "Old Seoul — palaces & hanok rooftops",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "bukchon-hanok-village",
            "note": ""
          },
          {
            "time": "11:30",
            "note": "",
            "noteKey": "meal",
            "restaurantSlug": "tosokchon-samgyetang"
          },
          {
            "time": "13:30",
            "spotSlug": "deoksugung-stonewall-path",
            "note": ""
          },
          {
            "time": "16:00",
            "spotSlug": "gwangjang-market",
            "note": ""
          }
        ]
      },
      {
        "day": 2,
        "theme": "Tower views — Namsan to Itaewon",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "namsan-seoul-tower",
            "note": ""
          },
          {
            "time": "13:00",
            "spotSlug": "myeongdong-shopping-street",
            "note": ""
          },
          {
            "time": "16:30",
            "spotSlug": "itaewon-street",
            "note": ""
          }
        ]
      },
      {
        "day": 3,
        "theme": "Hidden hillsides — Seongbuk & the fortress wall",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "korean-stone-art-museum",
            "note": ""
          },
          {
            "time": "12:30",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "14:30",
            "spotSlug": "naksan-park",
            "note": ""
          },
          {
            "time": "18:00",
            "note": "",
            "noteKey": "bookedMeal",
            "restaurantSlug": "deepin"
          }
        ]
      }
    ],
    "tips": [
      "Visit Bukchon’s restricted red zone only 10:00–17:00; follow closure notices. If closed, omit it and begin with your next open stop. Museum visits and hillside walks still require separate transport checks."
    ],
    "themeColor": "coral"
  },
  {
    "slug": "seoul-trending-now",
    "title": "Seoul Trending Now",
    "tagline": "Two days connecting Seoul Forest, modern Seoul and northern neighborhoods, with transport between districts.",
    "city": "Seoul",
    "days": 2,
    "budgetUSD": [
      90,
      180
    ],
    "bestFor": [
      "Repeat visitors",
      "New releases",
      "Instagram"
    ],
    "showSlugs": [
      "squid-game",
      "kpop-demon-hunters",
      "queen-of-tears"
    ],
    "dayPlans": [
      {
        "day": 1,
        "theme": "Gangnam gloss — screens, malls, ddakji",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "seoul-forest-station",
            "note": ""
          },
          {
            "time": "11:30",
            "spotSlug": "coex-kpop-square",
            "note": ""
          },
          {
            "time": "13:00",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "15:30",
            "spotSlug": "the-hyundai-seoul",
            "note": ""
          }
        ]
      },
      {
        "day": 2,
        "theme": "Northern Seoul — Gi-hun's lanes to the fortress wall",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "ssangmun-dong-neighborhood",
            "note": ""
          },
          {
            "time": "12:30",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "14:30",
            "spotSlug": "naksan-park",
            "note": ""
          },
          {
            "time": "17:30",
            "spotSlug": "myeongdong-shopping-street",
            "note": ""
          }
        ]
      }
    ],
    "tips": [
      "Seoul Forest, COEX and Yeouido are separate districts, not one walking route. In rain or when late, choose one indoor stop instead of crossing the city for every stop. Ssangmun remains a lived neighborhood."
    ],
    "themeColor": "plum"
  },
  {
    "slug": "jeju-tangerines-trail",
    "title": "Jeju: The Tangerines Trail",
    "tagline": "Four days pairing the confirmed Seongsan filming location with coastal and cultural visits. Not every stop is a Tangerines filming location.",
    "city": "Jeju",
    "days": 4,
    "budgetUSD": [
      260,
      420
    ],
    "bestFor": [
      "Emotional journeys",
      "Couples",
      "Slow travel"
    ],
    "showSlugs": [
      "when-life-gives-you-tangerines",
      "welcome-to-samdal-ri"
    ],
    "dayPlans": [
      {
        "day": 1,
        "theme": "Aewol — Ae-sun's west coast",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "handam-coastal-trail",
            "note": ""
          },
          {
            "time": "12:30",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "17:30",
            "spotSlug": "sinchang-windmill-coastal-road",
            "note": ""
          }
        ]
      },
      {
        "day": 2,
        "theme": "Seongsan — the sunrise peak",
        "stops": [
          {
            "time": "09:00",
            "spotSlug": "seongsan-ilchulbong",
            "note": ""
          },
          {
            "time": "10:30",
            "spotSlug": "seopjikoji",
            "note": ""
          },
          {
            "time": "12:00",
            "note": "",
            "noteKey": "bookedMeal",
            "restaurantSlug": "haenyeo-kitchen"
          }
        ]
      },
      {
        "day": 3,
        "theme": "Inland Jeju — forests and temples",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "andol-oreum-secret-forest",
            "note": ""
          },
          {
            "time": "13:00",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "15:00",
            "spotSlug": "gwaneumsa-temple",
            "note": ""
          }
        ]
      },
      {
        "day": 4,
        "theme": "South coast farewell",
        "stops": [
          {
            "time": "10:30",
            "spotSlug": "mangjangpo-port",
            "note": ""
          },
          {
            "time": "13:00",
            "note": "",
            "noteKey": "orchard"
          }
        ]
      }
    ],
    "tips": [
      "The east, west, inland and south days are separate driving/transfer plans. Confirm a vehicle or return transport for each day. In strong wind, omit the coast or summit rather than substituting an unverified trail. Gwangnyeong’s unverified village pin is excluded."
    ],
    "themeColor": "gold"
  },
  {
    "slug": "jeju-healing-dramas",
    "title": "Jeju Healing Dramas",
    "tagline": "Three days through forest, temple and coast, following each place’s stated connection to the dramas and access conditions.",
    "city": "Jeju",
    "days": 3,
    "budgetUSD": [
      200,
      330
    ],
    "bestFor": [
      "Slow travel",
      "Nature",
      "Solo recharge"
    ],
    "showSlugs": [
      "welcome-to-samdal-ri",
      "when-life-gives-you-tangerines"
    ],
    "dayPlans": [
      {
        "day": 1,
        "theme": "East — forest bathing",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "andol-oreum-secret-forest",
            "note": ""
          },
          {
            "time": "12:00",
            "note": "",
            "noteKey": "bookedMeal",
            "restaurantSlug": "haenyeo-kitchen"
          },
          {
            "time": "15:30",
            "spotSlug": "seongsan-ilchulbong",
            "note": ""
          }
        ]
      },
      {
        "day": 2,
        "theme": "Mountain to south sea",
        "stops": [
          {
            "time": "09:30",
            "spotSlug": "gwaneumsa-temple",
            "note": ""
          },
          {
            "time": "12:30",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "14:30",
            "spotSlug": "mangjangpo-port",
            "note": ""
          }
        ]
      },
      {
        "day": 3,
        "theme": "West wind finale",
        "stops": [
          {
            "time": "10:30",
            "spotSlug": "handam-coastal-trail",
            "note": ""
          },
          {
            "time": "16:00",
            "spotSlug": "sinchang-windmill-coastal-road",
            "note": ""
          }
        ]
      }
    ],
    "tips": [
      "Forest, temple and coast visits are separate transfers. Confirm forest access and the summit’s seasonal hours before departure. Treat sunset as a weather-dependent option, not the fixed time printed in the itinerary."
    ],
    "themeColor": "mint"
  },
  {
    "slug": "foodie-seoul-culinary-class-wars",
    "title": "Foodie Seoul: Culinary Class Wars",
    "tagline": "Market culture first; chef dining only with a confirmed booking. Use this three-day framework around the table you actually secure.",
    "city": "Seoul",
    "days": 3,
    "budgetUSD": [
      180,
      450
    ],
    "bestFor": [
      "Food pilgrims",
      "CCW fans",
      "Date trips"
    ],
    "showSlugs": [
      "culinary-class-wars",
      "kpop-demon-hunters"
    ],
    "dayPlans": [
      {
        "day": 1,
        "theme": "Street level — the flavor foundation",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "gwangjang-market",
            "note": ""
          },
          {
            "time": "14:00",
            "spotSlug": "myeongdong-shopping-street",
            "note": ""
          },
          {
            "time": "17:30",
            "note": "",
            "noteKey": "meal",
            "restaurantSlug": "myeongdong-kyoja"
          }
        ]
      },
      {
        "day": 2,
        "theme": "Gangnam — the White Spoon tier",
        "stops": [
          {
            "time": "11:00",
            "spotSlug": "coex-kpop-square",
            "note": ""
          },
          {
            "time": "12:30",
            "note": "",
            "noteKey": "bookedMeal",
            "restaurantSlug": "choi-dot"
          },
          {
            "time": "16:00",
            "spotSlug": "the-hyundai-seoul",
            "note": ""
          }
        ]
      },
      {
        "day": 3,
        "theme": "Mapo/Yongsan — the Black Spoon spirit",
        "stops": [
          {
            "time": "12:00",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "15:00",
            "spotSlug": "itaewon-street",
            "note": ""
          },
          {
            "time": "18:30",
            "note": "",
            "noteKey": "meal"
          }
        ]
      }
    ],
    "tips": [
      "Markets provide culinary context, not proof that the competition filmed there. Build the chef day around one confirmed booking, its actual branch and menu price. Do not book two tasting menus just to fill this timeline."
    ],
    "themeColor": "sunset"
  },
  {
    "slug": "suwon-and-gapyeong-day-trips",
    "title": "Lovely Runner & Winter Sonata Day Trips",
    "tagline": "Separate Seoul return trips for Suwon’s streets and Nami Island. Check local connections rather than treating both as one circuit.",
    "city": "Gyeonggi & Gapyeong",
    "days": 2,
    "budgetUSD": [
      80,
      150
    ],
    "bestFor": [
      "Day trips",
      "Romance",
      "Fans on a budget"
    ],
    "showSlugs": [
      "lovely-runner",
      "winter-sonata"
    ],
    "dayPlans": [
      {
        "day": 1,
        "theme": "Suwon — run, Sol, run",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "haenggung-dong-streets",
            "note": ""
          },
          {
            "time": "12:30",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "14:30",
            "spotSlug": "hwahongmun-gate",
            "note": ""
          }
        ]
      },
      {
        "day": 2,
        "theme": "Gapyeong — the original pilgrimage",
        "stops": [
          {
            "time": "09:30",
            "spotSlug": "nami-island",
            "note": ""
          },
          {
            "time": "13:00",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "15:00",
            "note": "",
            "noteKey": "return"
          }
        ]
      }
    ],
    "tips": [
      "Suwon and Gapyeong are two separate return trips from Seoul. Check your actual train, local bus/taxi and ferry connections. Keep the afternoon after Nami for returning; extra gardens are not included as a verified bus loop."
    ],
    "themeColor": "ocean"
  },
  {
    "slug": "gangwon-goblin-coast",
    "title": "Gangwon: The Goblin Coast",
    "tagline": "A coastal day and a mountain day with regional transfers. Access depends on sea conditions, weather and facility operation.",
    "city": "Gangneung & Pyeongchang",
    "days": 2,
    "budgetUSD": [
      140,
      260
    ],
    "bestFor": [
      "Winter magic",
      "Coast + mountains",
      "Photo hunters"
    ],
    "showSlugs": [
      "goblin",
      "winter-sonata"
    ],
    "dayPlans": [
      {
        "day": 1,
        "theme": "Gangneung — sea & summons",
        "stops": [
          {
            "time": "10:30",
            "spotSlug": "jumunjin-breakwater",
            "note": ""
          },
          {
            "time": "12:30",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "15:00",
            "note": "",
            "noteKey": "coast"
          }
        ]
      },
      {
        "day": 2,
        "theme": "Pyeongchang — firs & slopes",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "woljeongsa-fir-forest",
            "note": ""
          },
          {
            "time": "13:00",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "14:30",
            "spotSlug": "yongpyong-resort",
            "note": ""
          }
        ]
      }
    ],
    "tips": [
      "Coast and mountain stops require regional transfers beyond the KTX. Arrange pickup and return before leaving the station. With high waves, ice or gondola suspension, omit the affected stop; do not enter a closed breakwater."
    ],
    "themeColor": "night"
  },
  {
    "slug": "first-timer-everything",
    "title": "First-Timer's Everything Route",
    "tagline": "Five flexible days mixing Seoul neighborhoods with a separate Suwon day trip. Arrival and flight-day plans depend on your actual transport.",
    "city": "Seoul + day trip",
    "days": 5,
    "budgetUSD": [
      350,
      650
    ],
    "bestFor": [
      "First visit",
      "Doing it all",
      "Groups"
    ],
    "showSlugs": [
      "kpop-demon-hunters",
      "goblin",
      "squid-game",
      "culinary-class-wars",
      "lovely-runner"
    ],
    "dayPlans": [
      {
        "day": 1,
        "theme": "Arrival — Myeongdong basecamp",
        "stops": [
          {
            "time": "15:00",
            "spotSlug": "myeongdong-shopping-street",
            "note": ""
          },
          {
            "time": "18:00",
            "spotSlug": "namsan-seoul-tower",
            "note": ""
          }
        ]
      },
      {
        "day": 2,
        "theme": "Historic north",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "bukchon-hanok-village",
            "note": ""
          },
          {
            "time": "12:00",
            "note": "",
            "noteKey": "meal",
            "restaurantSlug": "tosokchon-samgyetang"
          },
          {
            "time": "14:00",
            "spotSlug": "deoksugung-stonewall-path",
            "note": ""
          },
          {
            "time": "17:00",
            "spotSlug": "gwangjang-market",
            "note": ""
          }
        ]
      },
      {
        "day": 3,
        "theme": "Trending Seoul",
        "stops": [
          {
            "time": "10:00",
            "spotSlug": "ssangmun-dong-neighborhood",
            "note": ""
          },
          {
            "time": "13:00",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "15:30",
            "spotSlug": "naksan-park",
            "note": ""
          },
          {
            "time": "18:30",
            "spotSlug": "the-hyundai-seoul",
            "note": ""
          }
        ]
      },
      {
        "day": 4,
        "theme": "Suwon day trip",
        "stops": [
          {
            "time": "09:30",
            "spotSlug": "haenggung-dong-streets",
            "note": ""
          },
          {
            "time": "12:30",
            "note": "",
            "noteKey": "meal"
          },
          {
            "time": "15:00",
            "spotSlug": "hwahongmun-gate",
            "note": ""
          }
        ]
      },
      {
        "day": 5,
        "theme": "Shop, pack, promise to return",
        "stops": [
          {
            "time": "10:00",
            "note": "",
            "noteKey": "shopping"
          },
          {
            "time": "13:00",
            "note": "",
            "noteKey": "meal",
            "restaurantSlug": "myeongdong-kyoja"
          },
          {
            "time": "15:00",
            "spotSlug": "coex-kpop-square",
            "note": ""
          }
        ]
      }
    ],
    "tips": [
      "Keep the Suwon return fare separate; a Seoul pass does not automatically cover every leg. On flight day, remove COEX unless airport travel and check-in leave enough margin. Bukchon’s restricted zone starts at 10:00."
    ],
    "themeColor": "coral"
  }
];
