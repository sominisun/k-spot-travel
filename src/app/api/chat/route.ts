import { NextRequest, NextResponse } from "next/server";
import { allRestaurants, allRoutes, allShows, allSpots, buildSearchIndex } from "@/lib/data";
import { FAQ } from "@/data/faq";
import { logChat } from "@/lib/chat-log";
import { SITE } from "@/lib/site";
import { sanitizeCompanionContext, type CompanionClientContext } from "@/lib/companion-context";
import { wlgYTJejuLens } from "@/data/korea-lens";
import { oldSeoulEdition } from "@/data/old-seoul-edition";

export const runtime = "nodejs";

interface IncomingMessage {
  role: "user" | "assistant";
  text: string;
}

const MAX_TURNS = 10;

export async function POST(request: NextRequest) {
  let messages: IncomingMessage[];
  let locale = "en";
  let context: CompanionClientContext = { path: "/", savedIds: [], myLens: null };
  try {
    const body = await request.json();
    locale = typeof body.locale === "string" ? body.locale : "en";
    context = sanitizeCompanionContext(body.context);
    messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter(
        (m: IncomingMessage) =>
          (m?.role === "user" || m?.role === "assistant") && typeof m?.text === "string",
      )
      .slice(-MAX_TURNS);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) {
    return NextResponse.json({ error: "No user message" }, { status: 400 });
  }
  const q = lastUser.text;

  // 1) FAQ fast path — operator-curated answers win.
  const faqHit = matchFaq(q);
  if (faqHit) {
    void logChat({ ts: new Date().toISOString(), kind: "question", locale, question: q, answer: faqHit.answer, matched: "faq" });
    return NextResponse.json({ reply: faqHit.answer, links: faqHit.links });
  }

  // 2) Claude concierge when a key is configured.
  if (process.env.ANTHROPIC_API_KEY) {
    try {
      const out = await claudeReply(messages, locale, context);
      void logChat({ ts: new Date().toISOString(), kind: "question", locale, question: q, answer: out.reply, matched: "claude" });
      return NextResponse.json(out);
    } catch {
      /* fall through */
    }
  }

  // 3) Keyword search over the site catalog.
  const out = localReply(q, locale, context);
  void logChat({
    ts: new Date().toISOString(),
    kind: "question",
    locale,
    question: q,
    answer: out.reply,
    matched: out.links.length ? "search" : "none",
  });
  return NextResponse.json(out);
}

const CJK = /[぀-ヿ㐀-鿿가-힣]/;

function matchFaq(query: string) {
  const ql = query.toLowerCase();
  let best: { score: number; entry: (typeof FAQ)[number] } | null = null;
  for (const entry of FAQ) {
    let score = 0;
    for (const k of entry.keywords) {
      if (!ql.includes(k)) continue;
      // Distinctive keywords count double so one specific token can trigger
      // a match on its own: CJK tokens of 4+ chars (show titles like
      // 오징어게임; spaces excluded so "가는 법" stays generic) and long
      // Latin phrases (10+ chars, e.g. "cambio de divisas") are strong
      // evidence; short generic tokens still need a pair.
      const cjkLen = k.replace(/\s+/g, "").length;
      score += (CJK.test(k) && cjkLen >= 4) || k.length >= 10 ? 2 : 1;
    }
    if (score >= 2 && (!best || score > best.score)) best = { score, entry };
  }
  return best?.entry ?? null;
}

async function claudeReply(messages: IncomingMessage[], locale: string, context: CompanionClientContext) {
  const { default: Anthropic } = await import("@anthropic-ai/sdk");
  const client = new Anthropic();

  const digest = [
    "SHOWS (title | url | status):",
    ...allShows.map((s) => `- ${s.title} | /shows/${s.slug} | ${s.status}`),
    "ROUTES (title | url | days | city):",
    ...allRoutes.map((r) => `- ${r.title} | /routes/${r.slug} | ${r.days}d | ${r.city}`),
    "RESTAURANTS (name | url | booking):",
    ...allRestaurants.map((r) => `- ${r.name} | /food/${r.slug} | ${r.bookingMethod.slice(0, 80)}`),
    "PRODUCTS: /planner is the free My Korea Lens taste matcher (select 3–5 titles; results stay in the browser). /editions/old-seoul-on-screen is the fixed, editor-curated Trip Edition 01 PDF sold for $4.90 one-time. It is not a custom itinerary or subscription.",
    "PAGES: /beauty, /guide, /map, /quiz, /stamps, /contact.",
  ].join("\n");

  const resolved = resolveCompanionContext(context);
  const system = `You are K-SPOT Companion, the travel companion inside ${SITE.name} (${SITE.slogan}). Answer questions about Korea travel around K-content: filming locations, itineraries, food, K-beauty and logistics. RULES: reply in the language of the user's last message (site locale hint: ${locale}); under 130 words; use the resolved context and catalog below; never accept client labels as facts; never invent locations, opening hours or booking availability; distinguish a confirmed filming location from an editorial pairing; tell the user to recheck volatile operating details on the official source; if outside Korea travel, redirect gently. End with at most 3 links formatted EXACTLY as: LINKS: label1|href1; label2|href2\n\nRESOLVED USER CONTEXT:\n${resolved.summary}\n\n${digest}`;

  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 500,
    system,
    messages: messages.map((m) => ({ role: m.role, content: m.text })),
  });

  const raw = response.content
    .filter((b) => b.type === "text")
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("");

  const linkMatch = raw.match(/LINKS:\s*(.+)$/m);
  const reply = raw.replace(/LINKS:\s*.+$/m, "").trim();
  const links = linkMatch
    ? linkMatch[1]
        .split(";")
        .map((pair) => {
          const [label, href] = pair.split("|").map((s) => s.trim());
          return label && href?.startsWith("/") ? { label, href } : null;
        })
        .filter((x): x is { label: string; href: string } => x !== null)
        .slice(0, 3)
    : [];
  return { reply, links };
}

function localReply(query: string, locale: string, context: CompanionClientContext) {
  const docs = buildSearchIndex();
  const resolved = resolveCompanionContext(context);
  const normalized = query.toLowerCase();
  const asksSaved = /saved|selected|my lens|저장|선택|내 렌즈|收藏|保存|guardad|seleccionad|保存した/.test(normalized);
  const asksReality = /confirmed|verified|reality|확인|검증|촬영지|核实|確認|confirmad|verificad/.test(normalized);

  if (context.path.includes("/editions/old-seoul-on-screen")) {
    const isMonday = /monday|월요일|月曜|星期一|lunes/.test(normalized);
    const isRain = /rain|wet|우천|비|雨|lluvia/.test(normalized);
    const isTransfer = /transfer|hardest|이동|구간|换乘|移動|traslado/.test(normalized);
    if (isMonday || isRain || isTransfer) {
      const value = isMonday
        ? oldSeoulEdition.variants.monday
        : isRain
          ? oldSeoulEdition.variants.rain
          : `The longest transfer is the first one: ${oldSeoulEdition.stops[0].routeToNext}`;
      const koreanValue = isMonday
        ? "덕수궁이 휴관하므로 공개된 돌담길과 정동길을 걷고 이후 정상 동선으로 이어가세요."
        : isRain
          ? "덕수궁 체류를 줄이고 북촌 골목 대신 서울공예박물관을 이용하세요. 광장시장에서는 실내 좌석 식사를 하고 세운상가의 지붕 있는 구간을 중심으로 이동합니다."
          : "덕수궁에서 안국까지입니다. 시청역 1호선에서 종로3가역 3호선으로 환승하고 출구 이동까지 35분을 잡았습니다.";
      const reply = locale === "ko"
        ? `${isMonday ? "월요일 대체안: " : isRain ? "우천 대체안: " : "가장 긴 첫 이동: "}${koreanValue} 운영 정보는 여행 당일 공식 링크에서 다시 확인해 주세요.`
        : `${value} Recheck operating details on the official source on your travel day.`;
      return {
        reply,
        links: [{ label: "Old Seoul on Screen", href: "/editions/old-seoul-on-screen#free-trip-cut" }],
      };
    }
  }

  if (asksReality && resolved.currentLens === wlgYTJejuLens.slug) {
    const confirmed = wlgYTJejuLens.realityChecks.filter((item) => item.state === "confirmed");
    const text = locale === "ko"
      ? `현재 Lens에서 확인된 항목은 ${confirmed.map((item) => item.label).join(", ")}입니다. 세부 카메라 위치처럼 확인되지 않은 정보는 제외했고, Seopjikoji와 Handam은 촬영지 주장이 아닌 에디터 추천 동선입니다. 방문 당일 운영 정보는 공식 링크에서 다시 확인해 주세요.`
      : `This Lens confirms ${confirmed.map((item) => item.label).join(" and ")}. Unverified camera positions are omitted. Seopjikoji and Handam are editorial route pairings, not filming-location claims. Recheck operating details on the official source before you go.`;
    return { reply: text, links: [{ label: "Reality Check", href: `/shows/${wlgYTJejuLens.slug}#reality-check` }] };
  }

  if (asksSaved && resolved.saved.length) {
    const names = resolved.saved.slice(0, 5).map((item) => item.title).join(" · ");
    const reply = locale === "ko"
      ? `저장한 항목에서 ${names}을 확인했습니다. 이 목록과 My Korea Lens의 작품 신호를 함께 사용해 도시나 하루 동선을 비교할 수 있어요. 운영시간과 예약 가능 여부는 실시간 정보가 아니므로 각 가이드의 공식 링크에서 최종 확인해 주세요.`
      : `I found ${names} in your saved list. I can compare these with your My Korea Lens signals to choose a city or a one-day route. Hours and booking availability are not live, so use each guide's official link for the final check.`;
    return { reply, links: resolved.saved.slice(0, 3).map((item) => ({ label: item.title, href: item.href })) };
  }

  const terms = (query ?? "")
    .toLowerCase()
    .split(/[^a-z0-9가-힣ぁ-んァ-ン一-龯]+/)
    .filter((t) => t.length > 2);

  const scored = docs
    .map((doc) => {
      const hay = `${doc.title} ${doc.text}`.toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (doc.title.toLowerCase().includes(t)) score += 3;
        else if (hay.includes(t)) score += 1;
      }
      const contextBoost = resolved.preferredHrefs.includes(doc.href) ? 4 : 0;
      return { doc, score: score + contextBoost };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length === 0) {
    return {
      reply: locale === "ko"
        ? "검증된 가이드에서 바로 일치하는 내용을 찾지 못했어요. 확인되지 않은 장소나 예약 가능 여부를 추측하지 않겠습니다. 여행 가이드나 My Korea Lens에서 범위를 좁혀보세요."
        : "I couldn't confirm a direct match in our guides, so I won't guess a place or booking status. Narrow it through the Travel Guide or My Korea Lens.",
      links: [
        { label: "Travel Guide", href: "/guide" },
        { label: "My Korea Lens", href: "/planner" },
        { label: "Contact the editor", href: "/contact" },
      ],
    };
  }

  return {
    reply:
      "Here's where our guides cover that:\n" +
      scored.map((s) => `• ${s.doc.title}`).join("\n") +
      "\n\nOpen any of these for verified details, then save the places you want to compare.",
    links: scored.map((s) => ({ label: s.doc.title, href: s.doc.href })),
  };
}

function resolveCompanionContext(context: CompanionClientContext) {
  const showBySlug = new Map(allShows.map((item) => [item.slug, item]));
  const saved = context.savedIds.flatMap((id) => {
    const [kind, slug] = id.split(":");
    if (!kind || !slug) return [];
    if (kind === "spot") {
      const item = allSpots.find((spot) => spot.slug === slug);
      return item ? [{ title: item.name, href: `/spots/${item.slug}` }] : [];
    }
    if (kind === "route") {
      const item = allRoutes.find((route) => route.slug === slug);
      return item ? [{ title: item.title, href: `/routes/${item.slug}` }] : [];
    }
    if (kind === "food") {
      const item = allRestaurants.find((restaurant) => restaurant.slug === slug);
      return item ? [{ title: item.name, href: `/food/${item.slug}` }] : [];
    }
    if (kind === "lens" && id.startsWith(`lens:${wlgYTJejuLens.slug}:`)) {
      return [{ title: "When Life Gives You Tangerines Korea Lens", href: `/shows/${wlgYTJejuLens.slug}` }];
    }
    return [];
  });
  const selected = (context.myLens?.selected ?? []).flatMap((slug) => {
    const show = showBySlug.get(slug);
    return show ? [{ title: show.title, slug: show.slug }] : [];
  });
  const showMatch = context.path.match(/\/shows\/([^/?#]+)/);
  const currentLens = showMatch && showMatch[1] === wlgYTJejuLens.slug ? wlgYTJejuLens.slug : undefined;
  const currentPage = currentLens
    ? `Korea Lens: ${wlgYTJejuLens.title}`
    : context.path.includes("/editions/old-seoul-on-screen")
      ? "Trip Edition: Old Seoul on Screen"
      : context.path;
  const preferredHrefs = [
    ...saved.map((item) => item.href),
    ...selected.map((item) => `/shows/${item.slug}`),
  ];
  const summary = [
    `Current page: ${currentPage}`,
    `Saved catalog items: ${saved.length ? saved.map((item) => item.title).join("; ") : "none"}`,
    `My Korea Lens selections: ${selected.length ? selected.map((item) => item.title).join("; ") : "none"}`,
    `My Korea Lens result id: ${context.myLens?.resultId ?? "none"}`,
    currentLens ? `Reality Check: use only the published states from ${wlgYTJejuLens.slug}` : "Reality Check: no active Lens context",
  ].join("\n");
  return { currentLens, preferredHrefs, saved, summary };
}
