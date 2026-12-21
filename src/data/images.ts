import placePhotos from "./place-photos.json";
import guidePhotos from "./guide-photos.json";

// Curated reusable destination photos; visible attribution is rendered by SourcedImage.
export interface SpotImage {
  url: string; page: string; artist: string; license: string; title: string;
  provider?: string;
  licenseUrl?: string;
  alt?: string;
  photoNote?: string;
  objectPosition?: string;
  gallery?: string[];
}
export const IMAGES: Record<string, SpotImage> = {
  ...placePhotos,
  ...guidePhotos,
  "gwanghwamun-square": { url: "/photos/catalog/gwanghwamun-square.webp", page: "https://commons.wikimedia.org/wiki/File:Nightview_of_the_Gwanghwamun_Square_2024.jpg", artist: "서울관광아카이브", provider: "Seoul Tourism Organization", license: "KOGL Type 1", licenseUrl: "https://www.kogl.or.kr/info/license.do", title: "Gwanghwamun Square, 2024", objectPosition: "50% 47%" },
  "much-seoul": { url: "/photos/catalog/much-seoul.webp", page: "https://commons.wikimedia.org/wiki/File:Buildings_National_Museum_of_Korean_Contemporary_History.jpg", artist: "kallerna", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", title: "Buildings from the museum · resized WebP" },
  "awon-hanok": { url: "/photos/catalog/awon-hanok.webp", page: "https://tong.visitkorea.or.kr/cms/resource/89/4114489_image2_1.jpg", artist: "ⓒ한국관광공사", provider: "TourAPI #4114489", license: "KOGL Type 1", licenseUrl: "https://www.kogl.or.kr/info/licenseType1.do", title: "전북_완주_아원_외부_8.jpg" },
  "oseong-hanok-village": { url: "/photos/catalog/oseong-hanok-village.webp", page: "https://tong.visitkorea.or.kr/cms/resource_photo/23/3516523_image2_1.jpg", artist: "ⓒ한국관광공사", provider: "TourAPI #3516523", license: "KOGL Type 1", licenseUrl: "https://www.kogl.or.kr/info/licenseType1.do", title: "오성한옥마을" },
  "cheongnyeongpo": { url: "/photos/catalog/cheongnyeongpo.webp", page: "https://commons.wikimedia.org/wiki/File:Korea_Yeongwol_Sketch_09_(8228244559).jpg", artist: "Korea.net / Korean Culture and Information Service (Jeon Han)", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", title: "Cheongnyeongpo, 2012 · resized WebP" },
  "jangneung-yeongwol": { url: "/photos/catalog/jangneung-yeongwol.webp", page: "https://commons.wikimedia.org/wiki/File:Jangreung_(Danjong),_Yeongwol,_March_2018.jpg", artist: "Jjw", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", title: "Jangneung, Yeongwol, March 2018 · resized WebP" },
  "gwanpungheon": { url: "/photos/catalog/gwanpungheon.webp", page: "https://commons.wikimedia.org/wiki/File:%EA%B4%80%ED%92%8D%ED%97%8C_01.jpg", artist: "ⓒ국가유산청(구 문화재청)", provider: "Wikimedia Commons", license: "KOGL Type 1", licenseUrl: "https://www.kogl.or.kr/info/licenseType1.do", title: "관풍헌 · 자규루 및 관풍헌 · WebP 변환" },
  "mokpo-modern-history-museum-1": { url: "/photos/catalog/mokpo-modern-history-museum-1.jpg", page: "https://commons.wikimedia.org/wiki/File:Mokpo_Modern_History_Museum_(Building_1)_20241005_001.jpg", artist: "Mobius6", license: "CC BY-SA 4.0", title: "Mokpo Modern History Museum (Building 1) 20241005 001.jpg" },
  "mungyeongsaejae-open-set": { url: "/photos/catalog/mungyeongsaejae-open-set.jpg", page: "https://commons.wikimedia.org/wiki/File:Mungyeong_Saejae_Open_Film_Set.jpg", artist: "Choi2451", license: "CC BY-SA 4.0", title: "Mungyeong Saejae Open Film Set.jpg" },

  "common-ground-seoul": { url: "/photos/catalog/common-ground-seoul.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=71648875", artist: "Rasmus Fonseca", license: "CC BY 3.0", title: "Common Ground (176800919).jpeg" },
  "sewoon-sangga": { url: "/photos/catalog/sewoon-sangga.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=121452672", artist: "MaRail", license: "CC BY-SA 4.0", title: "세운상가.jpg" },
  "iseltwald-pier": { url: "/photos/catalog/iseltwald-pier.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=3450500", artist: "Andrew Bossi", license: "CC BY-SA 2.5", title: "5506 - Iseltwald - Brienzersee.JPG" },
  "first-cliff-walk-grindelwald": { url: "/photos/catalog/grindelwald-first.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=144649130", artist: "Paradise Chronicle", license: "CC BY-SA 4.0", title: "Cliff walk auf Grindelwald First im Winter.jpg" },
  "deoksugung-stonewall-path": { url: "/photos/catalog/deoksugung-stonewall-path.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=98120687", artist: "travel oriented", license: "CC BY-SA 2.0", title: "Deoksugung-02 (4x3).jpg" },
  "itaewon-street": { url: "/photos/editorial/itaewon-street.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=157764242", artist: "eugene_o", license: "CC BY 2.0", title: "20231103 - Itaewon - 3.jpg" },
  "namsan-seoul-tower": { url: "/photos/editorial/namsan-seoul-tower.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=69526368", artist: "Kanishk0001", license: "CC BY-SA 4.0", title: "N Seoul Tower complex staircase.jpg" },
  "cheongha-market": { url: "/photos/editorial/cheongha-market.jpg", page: "https://commons.wikimedia.org/wiki/File:Cheongha_Market.jpg", artist: "@seungmia", license: "CC BY 3.0", title: "Cheongha Market.jpg" },
  "nami-island": { url: "/photos/catalog/nami-riverside-trees.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=41947891", artist: "Jocelyndurrey", license: "CC BY-SA 4.0", title: "남이섬 (27).JPG — riverside tree walk, 2015; not a drama still" },
  "yongpyong-resort": { url: "/photos/catalog/yongpyong-resort.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=23221307", artist: "Mkckim", license: "CC BY-SA 3.0", title: "Yongpyong Ski Resort.JPG" },
  "woljeongsa-fir-forest": { url: "/photos/editorial/woljeongsa-fir-forest.jpg", page: "https://commons.wikimedia.org/?curid=7458154", artist: "Steve46814", license: "CC BY-SA 3.0", title: "Korea-Gangwon-Woljeongsa Entrance 1687-07.JPG" },
  "seoul-forest-station": { url: "/photos/editorial/seoul-forest-station.jpg", page: "https://commons.wikimedia.org/wiki/File:Korail-Bundang-line-K211-Seoul-forest-station-platform-20181123-075238.jpg", artist: "LERK", license: "CC BY-SA 4.0", title: "Korail-Bundang-line-K211-Seoul-forest-station-platform-20181123-075238.jpg" },
  "gwangnyeong-ri-village": { url: "/photos/catalog/aewol-jeju.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=157065988", artist: "Jeong seolah", license: "CC0", title: "Aewol in Jeju island.jpg" },
  "seongsan-ilchulbong": { url: "/photos/editorial/seongsan-ilchulbong.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=155191677", artist: "Basile Morin", license: "CC BY-SA 4.0", title: "Hydrangea macrophylla in front of Seongsan Ilchulbong volcano at blue hour in Jeju Island South Korea.jpg" },
  "seopjikoji": { url: "/photos/editorial/seopjikoji.jpg", page: "https://commons.wikimedia.org/wiki/File:Jeju_Island_Seopjikoji.jpg", artist: "Engin Cukuroglu", license: "CC BY-SA 4.0", title: "Jeju Island Seopjikoji.jpg" },
  "aston-house-walkerhill": { url: "/photos/catalog/walkerhill-entrance.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=24895920", artist: "Michaela den", license: "CC BY-SA 3.0", title: "Sheraton Grande Walkerhill entrance.JPG" },
  "aqua-planet-ilsan": { url: "/photos/catalog/aqua-planet-ilsan.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=109093621", artist: "Republic of  Korea from Seoul, Republic of Korea", license: "CC BY-SA 2.0", title: "Hanwha Aqua Planet Ilsan 02 (16312736056).jpg" },
  "hwaseomun-pedestrian-bridge": { url: "/photos/catalog/hwaseomun-pedestrian-bridge.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=9197523", artist: "Craig Wyzik", license: "CC BY 2.0", title: "Hwaseong Fortress-002.jpg" },
  "hwahongmun-gate": { url: "/photos/editorial/hwahongmun-gate.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=143641535", artist: "Bernard Gagnon", license: "CC0", title: "Hwahongmun 01.jpg" },
  "haenggung-dong-streets": { url: "/photos/catalog/haenggung-palace.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=60776921", artist: "Adil", license: "CC BY-SA 4.0", title: "Hwaseong Haenggung Palace.jpg" },
  "gwaneumsa-temple": { url: "/photos/editorial/gwaneumsa-temple.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=189415564", artist: "Grapesurgeon", license: "CC BY-SA 4.0", title: "Jeju Gwaneumsa 07.jpg" },
  "bukchon-hanok-village": { url: "/photos/editorial/bukchon-hanok-village.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=155519606", artist: "Basile Morin", license: "CC BY-SA 4.0", title: "Bukchon-ro 11-gil street with hanok houses at blue hour in Bukchon Hanok Village Seoul.jpg" },
  "naksan-park": { url: "/photos/editorial/naksan-park.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=149376619", artist: "Dwxn", license: "CC BY-SA 4.0", title: "20240601 144028 Fortress Wall of Seoul - Seoul 02.jpg" },
  "coex-kpop-square": { url: "/photos/editorial/coex-kpop-square.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=4008866", artist: "ayustety", license: "CC BY-SA 2.0", title: "Bongeunsa-ro view from Intercontinental Hotel COEX, Seoul, Korea.jpg" },
  "gwangjang-market": { url: "/photos/editorial/gwangjang-market.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=143476471", artist: "Bgag", license: "CC0", title: "Gwangjang Market, Seoul 02.jpg" },
  "hanbyeok-tunnel": { url: "/photos/catalog/hanbyeokdang.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=31717460", artist: "Korea.net / Korean Culture and Information Service", license: "CC BY-SA 2.0", title: "KOCIS Jeonju- Hanbyeokdang (5724346967).jpg" },
  "jeonju-hanok-village": { url: "/photos/editorial/jeonju-hanok-village.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=143929529", artist: "Bernard Gagnon", license: "CC0", title: "Jeonju Hanok Maeul 02.jpg" },
  "geumneung-beach": { url: "/photos/editorial/geumneung-beach.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=149956163", artist: "Jeju Olle Foundation", license: "CC BY-SA 4.0", title: "Jeju Olle Route 14 (2).jpg" },
  "taejongdae": { url: "/photos/catalog/taejongdae.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=69089075", artist: "최광모 (Choe Kwangmo)", license: "CC0", title: "20180514태종대.jpg" },
  "hahoe-village": { url: "/photos/catalog/hahoe-village.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=145384467", artist: "Bernard Gagnon", license: "CC0", title: "Hahoe Folk Village 03.jpg" },
  "dongdaemun-market": { url: "/photos/catalog/dongdaemun-market.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=126851711", artist: "kallerna", license: "CC BY-SA 4.0", title: "Dongdaemun Shopping Complex, Seoul 4.jpg" },
  "bulgwangcheon-stream": { url: "/photos/catalog/bulgwangcheon-stream.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=132867681", artist: "Mobius6", license: "CC BY-SA 4.0", title: "Bulgwangcheon 20230403 015.jpg" },
  "hero-seoul": { url: "/photos/catalog/seoul-skyline-night.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=106106919", artist: "mauveine.kim", license: "CC0", title: "Seoul Skyline Night 2018.jpg" },
  "hero-palace": { url: "/photos/catalog/gyeongbokgung-palace.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=150610275", artist: "Basile Morin", license: "CC BY-SA 4.0", title: "Front view of the Imperial Throne Hall Geunjeongjeon at Gyeongbokgung Palace with blue sky in Seoul.jpg" },
  "hero-food": { url: "/photos/editorial/hero-food.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=164322904", artist: "Fatimald", license: "CC BY 4.0", title: "Street food in Myeondong, South Korea.jpg" },
  "hero-beauty": { url: "/photos/catalog/myeongdong.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=2791953", artist: "by thelearnr", license: "CC BY 2.0", title: "Seoul-Myeongdong-02.jpg" },
  "myeongdong-shopping-street": { url: "/photos/catalog/myeongdong.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=2791953", artist: "by thelearnr", license: "CC BY 2.0", title: "Seoul-Myeongdong-02.jpg" },
  "hero-jeju": { url: "/photos/editorial/seongsan-ilchulbong.jpg", page: "https://commons.wikimedia.org/w/index.php?curid=155191677", artist: "Basile Morin", license: "CC BY-SA 4.0", title: "Hydrangea macrophylla in front of Seongsan Ilchulbong volcano at blue hour in Jeju Island South Korea.jpg" },
};
