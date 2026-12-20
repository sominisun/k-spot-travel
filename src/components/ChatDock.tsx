"use client";
import { taiwanCopy } from "@/i18n/traditional";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { l, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict";
import { MY_LENS_EVENT, WISH_EVENT, myLensSnapshot, savedKoreaLens, wishList } from "@/lib/client-store";
import type { CompanionClientContext } from "@/lib/companion-context";
import { Icon } from "./ui";
import { CompanionPet } from "./CompanionPet";
import styles from "./CompanionDock.module.css";
import companionCopy from "@/data/l10n/companion-copy.json";

interface Msg {
  role: "user" | "assistant";
  text: string;
  links?: { label: string; href: string }[];
  id?: string;
  followups?: string[];
  voted?: boolean;
}

const COMPANION_COPY: Record<Locale, { label: string; hint: string; title: string; context: string; editorial: string; enhanced: string }> = {
  en: { label: "K-SPOT Companion", hint: "Search the verified guides", title: "Guide companion", context: "Using this page and your saved Lens as context", editorial: "Editor-curated guide search", enhanced: "AI-assisted guide search" },
  ko: { label: "K-SPOT Companion", hint: "검증된 가이드에서 찾기", title: "가이드 동행", context: "현재 페이지와 저장한 Lens를 문맥으로 확인 중", editorial: "에디터 검수 가이드 검색", enhanced: "AI 보조 가이드 검색" },
  ja: { label: "K-SPOT Companion", hint: "検証済みガイドを検索", title: "ガイド・コンパニオン", context: "このページと保存したLensを参考にしています", editorial: "編集部監修のガイド検索", enhanced: "AI支援ガイド検索" },
  zh: { label: "K-SPOT Companion", hint: "搜索已核实指南", title: "指南助手", context: "正参考当前页面和已保存的Lens", editorial: "编辑核实的指南搜索", enhanced: "AI辅助指南搜索" }, "zh-hant": taiwanCopy({ label: "K-SPOT Companion", hint: "搜索已核实指南", title: "指南助手", context: "正参考当前页面和已保存的Lens", editorial: "编辑核实的指南搜索", enhanced: "AI辅助指南搜索" }),
  es: { label: "K-SPOT Companion", hint: "Busca en guías verificadas", title: "Asistente de guías", context: "Usando esta página y tu Lens guardado como contexto", editorial: "Búsqueda editorial verificada", enhanced: "Búsqueda de guías asistida por IA" },
};

const PRIVACY_NOTICE: Record<Locale, { text: string; link: string }> = {
  en: { text: "Sending a question shares recent messages, this page and your saved Lens context with our server. Messages may be logged. Avoid personal details.", link: "Privacy details" },
  ko: { text: "질문을 보내면 최근 대화·현재 페이지·저장한 Lens 문맥이 서버에 전달되고 메시지가 기록될 수 있습니다. 개인정보는 입력하지 마세요.", link: "개인정보 처리 안내" },
  ja: { text: "質問を送ると、最近の会話・現在のページ・保存したLensの情報がサーバーへ送られ、記録される場合があります。個人情報は入力しないでください。", link: "プライバシーの詳細" },
  zh: { text: "发送问题会将近期对话、当前页面及收藏Lens的背景发送到服务器，消息可能被记录。请勿输入个人信息。", link: "隐私详情" }, "zh-hant": taiwanCopy({ text: "发送问题会将近期对话、当前页面及收藏Lens的背景发送到服务器，消息可能被记录。请勿输入个人信息。", link: "隐私详情" }),
  es: { text: "Al preguntar, envías mensajes recientes, esta página y tu Lens guardado al servidor. Los mensajes pueden registrarse. Evita datos personales.", link: "Información de privacidad" },
};

const CONTEXT_SUGGESTIONS: Record<Locale, { edition: string[]; lens: string[]; close: string; contact: string }> = {
  en: {
    edition: ["How should I use this edition on Monday?", "Which transfer is the hardest?", "Show me the rainy-day fallback"],
    lens: ["Show my selected titles", "Pick one day from my saved taste", "Show only confirmed filming places"],
    close: "Close",
    contact: "Contact",
  },
  ko: {
    edition: ["이 에디션을 월요일에 이용하려면?", "네 장소 중 이동이 가장 힘든 구간은?", "우천 대체 동선을 알려줘"],
    lens: ["내가 고른 작품을 보여줘", "저장한 취향으로 하루 코스를 골라줘", "확인된 촬영지만 보여줘"],
    close: "닫기",
    contact: "문의",
  },
  ja: {
    edition: ["月曜日はこのエディションをどう使う？", "最も大変な乗り換えはどこ？", "雨の日の代替ルートを見せて"],
    lens: ["選んだ作品を見せて", "保存した好みから一日を選んで", "確認済みのロケ地だけを見せて"],
    close: "閉じる",
    contact: "問い合わせ",
  },
  zh: {
    edition: ["周一怎样使用这个版本？", "哪一段换乘最费力？", "显示雨天备用路线"],
    lens: ["显示我所选的作品", "根据保存的偏好选择一日路线", "只显示已确认的拍摄地"],
    close: "关闭",
    contact: "联系",
  }, "zh-hant": taiwanCopy({
    edition: ["周一怎样使用这个版本？", "哪一段换乘最费力？", "显示雨天备用路线"],
    lens: ["显示我所选的作品", "根据保存的偏好选择一日路线", "只显示已确认的拍摄地"],
    close: "关闭",
    contact: "联系",
  }),
  es: {
    edition: ["¿Cómo uso esta edición un lunes?", "¿Cuál es el traslado más difícil?", "Muéstrame la alternativa para lluvia"],
    lens: ["Muestra mis títulos seleccionados", "Elige un día según mis gustos guardados", "Muestra solo lugares de rodaje confirmados"],
    close: "Cerrar",
    contact: "Contacto",
  },
};

function subscribeContext(onStoreChange: () => void) {
  window.addEventListener(WISH_EVENT, onStoreChange);
  window.addEventListener(MY_LENS_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(WISH_EVENT, onStoreChange);
    window.removeEventListener(MY_LENS_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function contextSnapshot() {
  return JSON.stringify({ savedIds: wishList(), myLens: savedKoreaLens(myLensSnapshot()) });
}

export function ChatDock({ locale, dict, aiEnabled, feedbackEnabled }: { locale: Locale; dict: Dict["chat"]; aiEnabled: boolean; feedbackEnabled: boolean }) {
  const pathname = usePathname();
  const copy = COMPANION_COPY[locale];
  const contextCopy = CONTEXT_SUGGESTIONS[locale];
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const latestReplyRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const snapshot = useSyncExternalStore(subscribeContext, contextSnapshot, () => '{"savedIds":[],"myLens":null}');

  const context = useMemo<CompanionClientContext>(() => {
    const stored = JSON.parse(snapshot) as Omit<CompanionClientContext, "path">;
    return { path: pathname, savedIds: stored.savedIds, myLens: stored.myLens };
  }, [pathname, snapshot]);

  const suggestions = useMemo(() => {
    if (pathname.includes("/editions/old-seoul-on-screen")) {
      return contextCopy.edition;
    }
    if (context.myLens?.selected.length) {
      return [contextCopy.lens[0], ...companionCopy[locale].starter.slice(0, 2)];
    }
    if (/\/(shows|spots)\//.test(pathname)) return companionCopy[locale].followups;
    return companionCopy[locale].starter;
  }, [context.myLens?.selected.length, contextCopy.edition, contextCopy.lens, locale, pathname]);

  useEffect(() => {
    (busy ? bottomRef.current : latestReplyRef.current)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }, [msgs, busy]);

  useEffect(() => {
    if (open) closeRef.current?.focus();
    else if (wasOpen.current) launcherRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  const send = async (text: string) => {
    const q = text.trim().slice(0, 1200);
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", text: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({ locale, context, messages: next.slice(-10).map((message) => ({ role: message.role, text: message.text })) }),
      });
      const data = (await response.json()) as { reply?: string; links?: Msg["links"]; id?: string; followups?: string[] };
      if (!response.ok || !data.reply) throw new Error("companion-unavailable");
      setMsgs((current) => [...current, { role: "assistant", text: data.reply || "…", links: data.links, id: data.id, followups: data.followups }]);
    } catch {
      setMsgs((current) => [...current, {
        role: "assistant",
        text: dict.escalate,
        links: [{ label: contextCopy.contact, href: "/contact" }],
      }]);
    } finally {
      setBusy(false);
    }
  };

  const vote = async (index: number, helpful: boolean) => {
    const message = msgs[index];
    const question = msgs.slice(0, index).reverse().find((item) => item.role === "user")?.text;
    setMsgs((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, voted: true } : item));
    try {
      await fetch("/api/chat/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, question, answer: message.text, helpful }),
      });
    } catch {
      // Feedback must never interrupt the travel flow.
    }
  };

  if (!open) {
    return (
      <button ref={launcherRef} type="button" className={styles.launcher} onClick={() => setOpen(true)} aria-label={copy.label} aria-haspopup="dialog">
        <CompanionPet />
        <span className={styles.launcherCopy}><strong>{copy.label}</strong><small>{copy.hint}</small></span>
      </button>
    );
  }

  return (
    <section className={styles.sheet} role="dialog" aria-label={copy.label} onKeyDown={(event) => { if (event.key === "Escape") { event.stopPropagation(); setOpen(false); } }}>
      <header className={styles.head}>
        <CompanionPet state={busy ? "thinking" : "listening"} />
        <div><p className={styles.headTitle}>{copy.title}</p><p className={styles.headSub}>{aiEnabled ? copy.enhanced : copy.editorial}</p></div>
        <button ref={closeRef} type="button" className={styles.close} aria-label={contextCopy.close} onClick={() => setOpen(false)}><Icon name="x" size={16} /></button>
      </header>
      <p className={styles.context}>
        {PRIVACY_NOTICE[locale].text}{" "}
        <a href={l(locale, "/privacy-policy")} className="underline underline-offset-2" onClick={() => setOpen(false)}>{PRIVACY_NOTICE[locale].link}</a>
      </p>

      <div className={styles.messages} role="log" aria-live="polite" aria-relevant="additions text">
        {msgs.length === 0 ? <div className={styles.suggestions}>{suggestions.map((suggestion) => (
          <button key={suggestion} type="button" className={styles.suggestion} onClick={() => void send(suggestion)}>{suggestion}</button>
        ))}</div> : null}

        {msgs.map((message, index) => (
          <div ref={message.role === "assistant" && index === msgs.length - 1 ? latestReplyRef : undefined} className={styles.messageGroup} key={`${message.role}-${index}`}>
            <div className={`${styles.bubble} ${message.role === "user" ? styles.user : styles.assistant}`}>{message.text}</div>
            {message.role === "assistant" && message.links?.length ? <div>
              <p className={styles.sourceLabel}>{dict.sources}</p>
              {message.links.map((link) => <Link key={link.href} href={link.href.startsWith("/") ? l(locale, link.href) : link.href} className={styles.source} onClick={() => setOpen(false)}>{link.label} →</Link>)}
            </div> : null}
            {feedbackEnabled && message.role === "assistant" && !message.voted ? <div className={styles.vote}>
              <button type="button" aria-label={dict.helpful} onClick={() => void vote(index, true)}><Icon name="thumbUp" size={13} /></button>
              <button type="button" aria-label={dict.notHelpful} onClick={() => void vote(index, false)}><Icon name="thumbDown" size={13} /></button>
            </div> : message.role === "assistant" && message.voted ? <p className={styles.sourceLabel}>{dict.thanksFeedback}</p> : null}
          </div>
        ))}
        {!busy && msgs.at(-1)?.role === "assistant" ? <div className={styles.suggestions}>{msgs.at(-1)?.followups?.map(q => <button key={q} type="button" className={styles.suggestion} onClick={() => void send(q)}>{q}</button>)}</div> : null}
        {busy ? <p className={styles.thinking}><CompanionPet state="thinking" />{dict.thinking}</p> : null}
        <div ref={bottomRef} />
      </div>

      <footer className={styles.composer}>
        <form className={styles.form} onSubmit={(event) => { event.preventDefault(); void send(input); }}>
          <input className={styles.input} aria-label={companionCopy[locale].followups[1]} value={input} maxLength={1200} onChange={(event) => setInput(event.target.value)} placeholder={companionCopy[locale].followups[1]} />
          <button type="submit" className={styles.send} aria-label={dict.send} disabled={busy || !input.trim()}><Icon name="send" size={15} /></button>
        </form>
        <Link href={l(locale, "/contact")} className={styles.human} onClick={() => setOpen(false)}>{dict.escalate}</Link>
      </footer>
    </section>
  );
}
