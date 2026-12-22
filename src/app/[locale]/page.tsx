import { taiwanCopy } from "@/i18n/traditional";
import { JsonLd } from "@/components/JsonLd";
import { PUBLISHER_LD } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { lensVisitHref } from "@/lib/lens-links";
import { oldSeoulEdition } from "@/data/old-seoul-edition";
import { HOME_INTRO_COPY } from "@/data/home-intro-copy";
import { EDITION_PURCHASE_COPY } from "@/data/edition-purchase-copy";
import { HOME_CITY_COPY } from "@/data/home-city-copy";
import { allShows, allSpots } from "@/lib/data";
import { lShow, regionLabel } from "@/lib/localize";
import { KOREA_LENS_PROFILES } from "@/data/korea-lens-profiles";
import { KOREA_LENSES } from "@/data/korea-lens";
import { localizeKoreaLens } from "@/lib/localize-korea-lens";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeDiscovery, type HomeSearchItem } from "@/components/HomeDiscovery";
import { SourcedImage } from "@/components/SourcedImage";
import { Icon } from "@/components/ui";
import { isLocale, l, type Locale } from "@/i18n/config";
import { showSearchText } from "@/lib/discovery";
import { DISCOVERY_COPY, discoveryCount } from "@/lib/discovery-copy";
import { DISCOVERY_LABELS } from "@/lib/navigation";
import styles from "@/components/HomeIA.module.css";

type HomeCopy = {
  kicker: string;
  title: string;
  intro: string;
  primary: string;
  searchPlaceholder: string;
  searchLabel: string;
  emptyLabel: string;
  popularLabel: string;
  noteEyebrow: string;
  noteTitle: string;
  routeEyebrow: string;
  routeTitle: string;
  routeMeta: string;
  flow: { title: string; text: string }[];
  featuredKicker: string;
  featuredTitle: string;
  featuredIntro: string;
  viewAll: string;
  connectionsKicker: string;
  connectionsTitle: string;
  connectionsIntro: string;
  connections: { badge: string; title: string; text: string; example: string }[];
  citiesKicker: string;
  citiesTitle: string;
  citiesIntro: string;
  cityDescriptions: Record<"Seoul" | "Jeju" | "Busan", string>;
  editionsKicker: string;
  editionsTitle: string;
  editionsIntro: string;
  editionLabel: string;
  openEdition: string;
  finalTitle: string;
  finalText: string;
  finalCta: string;
  lenses: {
    title: string;
    eyebrow: string;
    meta: string[];
    text: string;
    decision: string;
    href: string;
    imageSlug: string;
    keywords: string;
  }[];
};

const EN: HomeCopy = {
  kicker: "KOREA THROUGH WHAT YOU WATCHED",
  title: "Real K-Drama Filming Locations in Korea",
  intro: "Exact spots, transit routes and source-checked notes for the scenes you remember. Start with When Life Gives You Tangerines on Jeju’s east coast: a free day route with stops, travel time and a map.",
  primary: "See the free Jeju route",
  searchPlaceholder: "Search a title, feeling, or city",
  searchLabel: "Search titles and regions",
  emptyLabel: "No match yet. Try a title, Korean name or region, or browse the trips below.",
  popularLabel: "Start with",
  noteEyebrow: "KOREA LENS 01 · JEJU",
  noteTitle: "Choose a coast. Keep the feeling.",
  routeEyebrow: "YOUR FIRST TRIP CUT",
  routeTitle: "Sea work → local table → volcanic coast",
  routeMeta: "East Jeju · 5–7 hours",
  flow: [
    { title: "Watched", text: "Begin with the title, scene or feeling that stayed with you." },
    { title: "Understand", text: "See the culture and verified evidence behind the screen." },
    { title: "Experience", text: "Choose one coherent route instead of collecting pins." },
  ],
  featuredKicker: "FEATURED KOREA LENS",
  featuredTitle: "Three stories. Three ways into Korea.",
  featuredIntro: "Each Lens begins with a different decision. The evidence label tells you what is exact, contextual, or chosen by our editor.",
  viewAll: "Browse all titles",
  connectionsKicker: "SCREEN CONNECTIONS",
  connectionsTitle: "A familiar place is not always a filming location.",
  connectionsIntro: "K-SPOT shows the strength of the connection and whether the place can responsibly be visited now.",
  connections: [
    { badge: "EXACT PLACE", title: "Confirmed on screen", text: "An authoritative source confirms this specific place. The exact scene is stated only when the source identifies it.", example: "Example · Seoul Forest Station" },
    { badge: "CULTURAL CONTEXT", title: "Understand the story here", text: "The place explains the people, work or culture behind the title without being presented as a set.", example: "Example · Jeju Haenyeo Museum" },
    { badge: "EDITOR'S PAIRING", title: "Chosen for a better day", text: "A transparent editorial connection that keeps the route useful, coherent and visitable.", example: "Example · Gwangjang Market" },
  ],
  citiesKicker: "CHOOSE A CITY",
  citiesTitle: "Let one place hold the story together.",
  citiesIntro: "City pages group Lens decisions, public screen connections and practical routes without mixing unverified pins into the map.",
  cityDescriptions: { Seoul: "Subway scenes, neighborhood life and the city beneath global hits.", Jeju: "Sea labor, distance and the volcanic coast behind island stories.", Busan: "Harbor scale, hillside streets and screen journeys beyond Seoul." },
  editionsKicker: "TRIP EDITION",
  editionsTitle: "One finished Seoul day, ready to carry.",
  editionsIntro: "Carry the day offline with transfer notes, Korean address cards, map QR codes and backup plans.",
  editionLabel: "PAID · EDITOR-BUILT",
  openEdition: "Open edition",
  finalTitle: "Your watchlist already knows where to begin.",
  finalText: "Choose three to five titles and find the themes, feeling and city rhythm they share.",
  finalCta: "Build My Korea Lens",
  lenses: [
    { title: "When Life Gives You Tangerines — The Jeju It Showed Us", eyebrow: "THE SEA THAT RAISED THEM", meta: ["JEJU", "5–7 HOURS", "1 EXACT PLACE"], text: "Start with haenyeo work, then let one volcanic coast carry the day.", decision: "Choose East Jeju or one quiet west-coast walk", href: "/shows/when-life-gives-you-tangerines", imageSlug: "seongsan-ilchulbong", keywords: "tangerines jeju sea haenyeo island east west 폭싹 속았수다" },
    { title: "Culinary Class Wars — The Korean Table After the Competition", eyebrow: "THE TABLE AFTER THE SHOW", meta: ["SEOUL", "2–4 HOURS", "SEASON 1"], text: "Choose an accessible market tasting or build the day around one confirmed chef reservation.", decision: "Choose market-first or reservation-first", href: "/shows/culinary-class-wars", imageSlug: "gwangjang-market", keywords: "culinary food chef restaurant market 흑백요리사 광장시장" },
    { title: "Squid Game — Seoul Beneath the Game", eyebrow: "THE ORDINARY CITY OUTSIDE THE GAME", meta: ["SEOUL", "2–4 HOURS", "ACCESS CHECKED"], text: "Visit a working station or a broader neighborhood without turning commuters and homes into attractions.", decision: "Choose Seoul Forest or Ssangmun", href: "/shows/squid-game", imageSlug: "seoul-forest-station", keywords: "squid game seoul forest station ssangmun 오징어게임 서울숲 쌍문" },
  ],
};

const KO: HomeCopy = {
  ...EN,
  kicker: "내가 본 작품으로 이해하는 한국",
  title: "본 이야기가, 여행할 한국을 열어줍니다.",
  intro: "〈폭싹 속았수다〉 속 제주 동쪽 바다를 따라가 보세요. 하루에 들를 곳과 소요 시간, 지도를 무료로 볼 수 있어요.",
  primary: "제주 하루 코스 무료로 보기",
  searchPlaceholder: "작품·감정·도시로 검색",
  searchLabel: "작품·지역 검색",
  emptyLabel: "검색 결과가 없습니다. 작품명이나 지역을 짧게 입력하거나 지역으로 장소를 찾아보세요.",
  popularLabel: "먼저 보기",
  noteEyebrow: "KOREA LENS 01 · 제주",
  noteTitle: "한쪽 해안을 고르고, 감정은 간직하세요.",
  routeEyebrow: "첫 번째 무료 TRIP CUT",
  routeTitle: "바다의 노동 → 로컬 식탁 → 화산 해안",
  routeMeta: "제주 동부 · 5–7시간",
  flow: [
    { title: "WATCHED", text: "기억에 남은 작품, 장면 또는 감정에서 시작합니다." },
    { title: "UNDERSTAND", text: "화면 뒤의 문화와 검증된 근거를 이해합니다." },
    { title: "EXPERIENCE", text: "핀을 모으는 대신 하나의 자연스러운 동선을 고릅니다." },
  ],
  featuredKicker: "대표 KOREA LENS",
  featuredTitle: "세 작품, 한국으로 들어가는 세 가지 방법.",
  featuredIntro: "각 Lens는 서로 다른 여행 결정에서 시작합니다. 근거 배지로 실제 촬영지, 문화 맥락, 에디터 추천을 구분합니다.",
  viewAll: "전체 작품 보기",
  connectionsKicker: "화면과 장소의 연결",
  connectionsTitle: "익숙한 장소가 언제나 촬영지는 아닙니다.",
  connectionsIntro: "K-SPOT은 연결 근거의 강도와 지금 책임 있게 방문할 수 있는지를 함께 표시합니다.",
  connections: [
    { badge: "EXACT PLACE", title: "화면에서 공식 확인", text: "공신력 있는 출처가 이 장소를 확인합니다. 출처가 특정한 경우에만 정확한 장면까지 표시합니다.", example: "예시 · 서울숲역" },
    { badge: "CULTURAL CONTEXT", title: "이곳에서 이야기를 이해", text: "촬영지로 오해시키지 않으면서 작품 속 사람, 노동, 문화를 설명하는 장소입니다.", example: "예시 · 제주해녀박물관" },
    { badge: "EDITOR'S PAIRING", title: "더 좋은 하루를 위한 선택", text: "동선을 유용하고 자연스럽게 만드는 편집 추천임을 투명하게 밝힙니다.", example: "예시 · 광장시장" },
  ],
  citiesKicker: "도시로 선택하기",
  citiesTitle: "한 도시가 이야기를 이어주게 하세요.",
  citiesIntro: "도시 페이지는 미확인 핀을 섞지 않고 Lens 선택, 공개 촬영 연결, 실제 이동 동선을 묶습니다.",
  cityDescriptions: { Seoul: "지하철 장면, 생활권, 세계적인 작품 아래의 서울.", Jeju: "섬 이야기 뒤의 바다 노동, 거리와 화산 해안.", Busan: "항구의 스케일과 산복도로, 서울 밖의 화면 여행." },
  editionsKicker: "TRIP EDITION",
  editionsTitle: "완성된 서울의 하루를 그대로 들고 가세요.",
  editionsIntro: "이동 순서와 한국어 주소 카드, 지도 QR 코드, 일정이 달라질 때 쓸 대안을 오프라인에서도 볼 수 있어요.",
  editionLabel: "유료 · 에디터 구성",
  openEdition: "Edition 열기",
  finalTitle: "시청 목록이 이미 시작점을 알고 있습니다.",
  finalText: "작품 3~5개를 고르면 서로 겹치는 주제, 감정과 도시 리듬을 찾습니다.",
  finalCta: "나의 Korea Lens 만들기",
  lenses: [
    { ...EN.lenses[0], eyebrow: "그들을 키운 바다", meta: ["제주", "5–7시간", "공식 장소 1곳"], text: "해녀의 노동에서 시작해 하나의 화산 해안으로 하루를 이어갑니다.", decision: "제주 동부 또는 조용한 서부 해안 중 선택" },
    { ...EN.lenses[1], eyebrow: "경연 뒤에 남은 식탁", meta: ["서울", "2–4시간", "시즌 1"], text: "접근하기 쉬운 시장 한 끼와 확정된 셰프 예약 중 하나를 고릅니다.", decision: "시장 중심 또는 예약 중심으로 선택" },
    { ...EN.lenses[2], eyebrow: "게임 밖의 평범한 도시", meta: ["서울", "2–4시간", "방문 상태 확인"], text: "통근자와 주거지를 관광 대상으로 만들지 않고 역 또는 생활권을 경험합니다.", decision: "서울숲 또는 쌍문 중 선택" },
  ],
};

const COPY: Record<Locale, HomeCopy> = {
  en: EN,
  ko: KO,
  ja: { ...EN, searchPlaceholder: "作品・気分・都市から検索", searchLabel: "作品と地域を検索", emptyLabel: "一致する項目がありません。作品名、韓国語名、地域を入力するか、下の旅から選んでください。", popularLabel: "まず見る", primary: "済州の無料ルートを見る" },
  zh: { ...EN, searchPlaceholder: "按作品、感受或城市搜索", searchLabel: "搜索作品和地区", emptyLabel: "暂未找到匹配项。请尝试作品名、韩文名或地区，也可以浏览下方行程。", popularLabel: "从这里开始", primary: "查看济州免费一日路线" }, "zh-hant": taiwanCopy({ ...EN, searchPlaceholder: "按作品、感受或城市搜索", searchLabel: "搜索作品和地区", emptyLabel: "暂未找到匹配项。请尝试作品名、韩文名或地区，也可以浏览下方行程。", popularLabel: "从这里开始", primary: "查看济州免费一日行程" }),
  es: { ...EN, searchPlaceholder: "Busca por título, emoción o ciudad", searchLabel: "Buscar títulos y regiones", emptyLabel: "No hay coincidencias. Prueba con un título, nombre coreano o región, o explora los viajes de abajo.", popularLabel: "Empieza con", primary: "Ver ruta gratuita de Jeju" },
};

const CITIES = [
  { name: "Seoul" as const, image: "hero-seoul", query: "seoul" },
  { name: "Jeju" as const, image: "hero-jeju", query: "jeju" },
  { name: "Busan" as const, image: "taejongdae", query: "busan" },
];

const jejuDay = lensVisitHref("when-life-gives-you-tangerines", "east-jeju");

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const copy: HomeCopy = { ...COPY[locale], ...(locale === "ja" || locale === "zh" || locale === "zh-hant" || locale === "es" ? HOME_INTRO_COPY[locale] : {}), ...HOME_CITY_COPY[locale] };
  if (locale !== "en") copy.lenses = copy.lenses.map((card) => {
    const slug = card.href.split("/").pop();
    const source = KOREA_LENSES.find(lens => lens.slug === slug);
    const show = allShows.find(show => show.slug === slug);
    if (!source || !show) return card;
    const lens = localizeKoreaLens(source, locale);
    return { ...card, title: lShow(show, locale).title, eyebrow: lens.presentation.fieldNoteTitle,
      meta: [lens.presentation.placeLabel, lens.durationLabel], text: lens.dek,
      decision: lens.choices.map(choice => choice.label).join(" / ") };
  });
  const discovery = DISCOVERY_COPY[locale];
  const localPath = (path: string) => l(locale, path);
  const searchItems: HomeSearchItem[] = [
    ...allShows.map((show) => {
      const profile = KOREA_LENS_PROFILES.find((item) => item.slug === show.slug);
      const localized = lShow(show, locale);
      const sourceLens = profile ? KOREA_LENSES.find((item) => item.slug === show.slug) : undefined;
      const lens = sourceLens ? localizeKoreaLens(sourceLens, locale) : undefined;
      return { title: localized.title, eyebrow: profile ? "Korea Lens" : discovery.guides, description: lens?.dek ?? localized.whyVisit, href: localPath(`/shows/${show.slug}`), keywords: showSearchText(show, locale) };
    }),
    ...CITIES.map((city) => ({ title: regionLabel(city.query, locale), eyebrow: copy.citiesKicker, description: copy.cityDescriptions[city.name], href: localPath(`/spots?region=${city.query}`), keywords: `${city.name} ${regionLabel(city.query, "ko")} ${regionLabel(city.query, locale)} city 도시 城市 ciudad` })),
  ];

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{copy.kicker}</p>
            <h1>{copy.title}</h1>
            <p>{copy.intro}</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryAction} href={localPath(jejuDay)}>{copy.primary}<Icon name="arrow" size={16} /></Link>
              <Link className={styles.secondaryAction} href={localPath("/shows")}>{copy.viewAll}</Link>
            </div>
            <HomeDiscovery items={searchItems} placeholder={copy.searchPlaceholder} searchLabel={copy.searchLabel} emptyLabel={copy.emptyLabel} popularLabel={copy.popularLabel} searchHref={localPath("/shows")} />
            <p className={styles.plannerEntry}><Link href={localPath("/spots")}>{discovery.placeEntry}</Link> · {discovery.unsure} <Link href={localPath("/planner")}>My Korea Lens →</Link></p>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.paperBack} /><div className={styles.paperMap} /><div className={styles.paperInk} aria-hidden="true" /><div className={styles.paperSun} /><div className={styles.paperBlue} />
            <div className={styles.heroPhoto}><span className={styles.photoTape} aria-hidden="true" /><SourcedImage slug="seongsan-ilchulbong" alt={copy.routeMeta} ratio="aspect-[4/3]" sizes="(min-width: 980px) 45vw, 90vw" priority /><Link className={styles.photoLink} href={localPath(jejuDay)} aria-label={copy.primary} /></div>
            <div className={styles.heroPhotoSecondary}><span className={styles.photoCorner} aria-hidden="true" /><SourcedImage slug="seopjikoji" alt="The coastal path at Seopjikoji on Jeju Island" ratio="aspect-[4/3]" sizes="(min-width: 980px) 20vw, 48vw" /></div>
            <div className={styles.heroPhotoAccent}><SourcedImage slug="namsan-seoul-tower" alt="A photographic Seoul detail from N Seoul Tower" ratio="aspect-[3/4]" sizes="(min-width: 980px) 10vw, 24vw" /></div>
            <div className={styles.fieldNote}><span>{copy.noteEyebrow}</span><strong>{copy.noteTitle}</strong></div>
            <Link className={styles.routeSlip} href={localPath(jejuDay)} aria-label={copy.primary}><span>{copy.routeEyebrow}</span><strong>{copy.routeTitle}</strong><small>{copy.routeMeta} →</small></Link>
            <div className={styles.passportStampRound} aria-hidden="true"><span>K-SPOT JOURNEY</span><strong>JEJU</strong><small>KOREA LENS 01</small></div>
            <div className={styles.passportStampAngle} aria-hidden="true"><span>SCREEN<br />TO COAST</span><small>FIELD CUT</small></div>
          </div>
        </div>
      </section>

      <section className={styles.flow} aria-label="How Korea Lens works"><div className={styles.flowInner}>
        {copy.flow.map((step, index) => <div className={styles.flowStep} key={step.title}><span className={styles.flowIndex}>{String(index + 1).padStart(2, "0")}</span><div><h2>{step.title}</h2><p>{step.text}</p></div></div>)}
      </div></section>

      <section id="featured-lenses" className={styles.section}>
        <div className={styles.sectionHead}><div><p className={styles.sectionKicker}>{copy.featuredKicker}</p><h2>{copy.featuredTitle}</h2></div><p>{copy.featuredIntro}</p></div>
        <div className={styles.lensGrid}>{copy.lenses.map((lens) => (
          <Link className={styles.lensCard} key={lens.title} href={localPath(lens.href)}>
            <div className={styles.lensMedia}><SourcedImage slug={lens.imageSlug} alt={lens.title} ratio="aspect-[4/3]" sizes="(min-width: 980px) 34vw, 92vw" fallbackTitle={lens.title} captionLink={false} /></div>
            <div className={styles.lensBody}><p className={styles.cardKicker}>{lens.eyebrow}</p><div className={styles.lensMeta}>{lens.meta.map((item) => <span key={item}>{item}</span>)}</div><h3>{lens.title}</h3><p>{lens.text}</p><div className={styles.lensDecision}>{lens.decision} →</div></div>
          </Link>
        ))}</div>
        <div className="mt-7"><Link className={styles.textLink} href={localPath("/shows")}>{copy.viewAll}<Icon name="arrow" size={15} /></Link></div>
      </section>

      <section id="cities" className={styles.citiesSection}><div className={styles.section}>
        <div className={styles.sectionHead}><div><p className={styles.sectionKicker}>{DISCOVERY_LABELS[locale].places}</p><h2>{discovery.placeEntry}</h2></div><p>{discovery.regionIntro}</p></div>
        <div className={styles.cityGrid}>{CITIES.map((city) => <Link className={styles.cityCard} key={city.name} href={localPath(`/spots?region=${city.query}`)}><SourcedImage slug={city.image} alt={city.name} ratio="aspect-[4/3]" sizes="(min-width: 720px) 33vw, 92vw" captionLink={false} /><div className={styles.cityCopy}><span>{discoveryCount(locale, "places", allSpots.filter((spot) => spot.region === city.query).length)}</span><h3>{regionLabel(city.query, locale)}</h3><p>{copy.cityDescriptions[city.name]}</p></div></Link>)}</div>
      </div></section>

      <section id="screen-connections" className={styles.connectionBand}><div className={styles.section}>
        <div className={styles.sectionHead}><div><p className={styles.sectionKicker}>{copy.connectionsKicker}</p><h2>{copy.connectionsTitle}</h2></div><p>{copy.connectionsIntro}</p></div>
        <div className={styles.connectionGrid}>{copy.connections.map((connection) => <article className={styles.connectionCard} key={connection.badge}><span>{connection.badge}</span><h3>{connection.title}</h3><p>{connection.text}</p><strong>{connection.example}</strong></article>)}</div>
      </div></section>

      <section id="trip-editions" className={styles.section}>
        <div className={styles.sectionHead}><div><p className={styles.sectionKicker}>{copy.editionsKicker}</p><h2>{copy.editionsTitle}</h2></div><p>{copy.editionsIntro}</p></div>
        <div className={styles.editionGrid}>
          <Link className={styles.editionCard} href={localPath("/editions/old-seoul-on-screen")}>
            <span>{copy.editionLabel} · {EDITION_PURCHASE_COPY[locale].format} · {oldSeoulEdition.product.price}</span>
            <h3>{oldSeoulEdition.product.shortName}</h3>
            <p>{EDITION_PURCHASE_COPY[locale].promise}</p>
            <strong>{copy.openEdition} →</strong>
          </Link>
        </div>
      </section>

      <section className={styles.finalCta}><div><h2>{copy.finalTitle}</h2><p>{copy.finalText}</p></div><Link href={localPath("/planner")}>{copy.finalCta}</Link></section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", "@id": `${SITE.url}/#website`, name: SITE.name, url: `${SITE.url}/${locale}`, inLanguage: locale, publisher: { "@id": `${SITE.url}/#organization` } },
            { ...PUBLISHER_LD, "@id": `${SITE.url}/#organization`, contactPoint: { "@type": "ContactPoint", contactType: "editorial", email: SITE.contactEmail } },
          ],
        }}
      />
    </div>
  );
}
