"use client";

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

interface Msg {
  role: "user" | "assistant";
  text: string;
  links?: { label: string; href: string }[];
  id?: string;
  voted?: boolean;
}

const COMPANION_COPY: Record<Locale, { label: string; hint: string; title: string; context: string; editorial: string; enhanced: string }> = {
  en: { label: "K-SPOT Companion", hint: "Search the verified guides", title: "Guide companion", context: "Using this page and your saved Lens as context", editorial: "Editor-curated guide search", enhanced: "AI-assisted guide search" },
  ko: { label: "K-SPOT Companion", hint: "검증된 가이드에서 찾기", title: "가이드 동행", context: "현재 페이지와 저장한 Lens를 문맥으로 확인 중", editorial: "에디터 검수 가이드 검색", enhanced: "AI 보조 가이드 검색" },
  ja: { label: "K-SPOT Companion", hint: "検証済みガイドを検索", title: "ガイド・コンパニオン", context: "このページと保存したLensを参考にしています", editorial: "編集部監修のガイド検索", enhanced: "AI支援ガイド検索" },
  zh: { label: "K-SPOT Companion", hint: "搜索已核实指南", title: "指南助手", context: "正参考当前页面和已保存的Lens", editorial: "编辑核实的指南搜索", enhanced: "AI辅助指南搜索" },
  es: { label: "K-SPOT Companion", hint: "Busca en guías verificadas", title: "Asistente de guías", context: "Usando esta página y tu Lens guardado como contexto", editorial: "Búsqueda editorial verificada", enhanced: "Búsqueda de guías asistida por IA" },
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
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const snapshot = useSyncExternalStore(subscribeContext, contextSnapshot, () => '{"savedIds":[],"myLens":null}');

  const context = useMemo<CompanionClientContext>(() => {
    const stored = JSON.parse(snapshot) as Omit<CompanionClientContext, "path">;
    return { path: pathname, savedIds: stored.savedIds, myLens: stored.myLens };
  }, [pathname, snapshot]);

  const suggestions = useMemo(() => {
    if (pathname.includes("/editions/old-seoul-on-screen")) {
      return locale === "ko"
        ? ["이 에디션을 월요일에 이용하려면?", "네 장소 중 이동이 가장 힘든 구간은?", "우천 대체 동선을 알려줘"]
        : ["How should I use this edition on Monday?", "Which transfer is the hardest?", "Show me the rainy-day fallback"];
    }
    if (context.myLens?.selected.length) {
      return locale === "ko"
        ? ["내가 고른 작품에 맞는 도시를 비교해줘", "저장한 취향으로 하루 코스를 골라줘", "확인된 촬영지만 보여줘"]
        : ["Compare cities for my selected titles", "Pick one day from my saved taste", "Show only confirmed filming places"];
    }
    return dict.suggestions;
  }, [context.myLens?.selected.length, dict.suggestions, locale, pathname]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, busy]);

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", text: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, context, messages: next.map((message) => ({ role: message.role, text: message.text })) }),
      });
      const data = (await response.json()) as { reply?: string; links?: Msg["links"]; id?: string };
      if (!response.ok || !data.reply) throw new Error("companion-unavailable");
      setMsgs((current) => [...current, { role: "assistant", text: data.reply || "…", links: data.links, id: data.id }]);
    } catch {
      setMsgs((current) => [...current, {
        role: "assistant",
        text: dict.escalate,
        links: [{ label: "Contact", href: l(locale, "/contact") }],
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
      <button type="button" className={styles.launcher} onClick={() => setOpen(true)} aria-label={copy.label}>
        <CompanionPet />
        <span className={styles.launcherCopy}><strong>{copy.label}</strong><small>{copy.hint}</small></span>
      </button>
    );
  }

  return (
    <section className={styles.sheet} role="dialog" aria-label={copy.label}>
      <header className={styles.head}>
        <CompanionPet state={busy ? "thinking" : "listening"} />
        <div><p className={styles.headTitle}>{copy.title}</p><p className={styles.headSub}>{aiEnabled ? copy.enhanced : copy.editorial}</p></div>
        <button type="button" className={styles.close} aria-label="Close" onClick={() => setOpen(false)}><Icon name="x" size={16} /></button>
      </header>
      <p className={styles.context}>{copy.context}</p>

      <div className={styles.messages}>
        {msgs.length === 0 ? <div className={styles.suggestions}>{suggestions.map((suggestion) => (
          <button key={suggestion} type="button" className={styles.suggestion} onClick={() => void send(suggestion)}>{suggestion}</button>
        ))}</div> : null}

        {msgs.map((message, index) => (
          <div className={styles.messageGroup} key={`${message.role}-${index}`}>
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
        {busy ? <p className={styles.thinking}><CompanionPet state="thinking" />{dict.thinking}</p> : null}
        <div ref={bottomRef} />
      </div>

      <footer className={styles.composer}>
        <form className={styles.form} onSubmit={(event) => { event.preventDefault(); void send(input); }}>
          <input className={styles.input} value={input} onChange={(event) => setInput(event.target.value)} placeholder={dict.placeholder} />
          <button type="submit" className={styles.send} aria-label={dict.send} disabled={busy || !input.trim()}><Icon name="send" size={15} /></button>
        </form>
        <Link href={l(locale, "/contact")} className={styles.human} onClick={() => setOpen(false)}>{dict.escalate}</Link>
      </footer>
    </section>
  );
}
