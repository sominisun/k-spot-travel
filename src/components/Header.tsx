"use client";
import { taiwanCopy } from "@/i18n/traditional";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PUBLISHED_LOCALES, LOCALE_LABELS, l, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict";
import { Icon } from "./ui";
import { discoveryNavigation } from "@/lib/navigation";
import { WISH_EVENT, wishCount } from "@/lib/client-store";

export function Header({ locale, dict }: { locale: Locale; dict: Dict["nav"] }) {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [wishes, setWishes] = useState(0);
  const pathname = usePathname();
  const languageButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const labels = {
    en: { language: "Language", menu: "Menu", navigation: "Main navigation" },
    ko: { language: "언어 선택", menu: "메뉴", navigation: "주 메뉴" },
    ja: { language: "言語を選択", menu: "メニュー", navigation: "メインナビゲーション" },
    zh: { language: "选择语言", menu: "菜单", navigation: "主导航" }, "zh-hant": taiwanCopy({ language: "选择语言", menu: "菜单", navigation: "主导航" }),
    es: { language: "Elegir idioma", menu: "Menú", navigation: "Navegación principal" },
  }[locale];

  useEffect(() => {
    const update = () => setWishes(wishCount());
    update();
    window.addEventListener(WISH_EVENT, update);
    return () => window.removeEventListener(WISH_EVENT, update);
  }, []);

  const rest = pathname.replace(/^\/(?:zh-hant|[a-z]{2})(?=\/|$)/, "") || "/";

  const NAV = discoveryNavigation(locale);

  const isActive = (href: string) => (rest === href || rest.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (langOpen) { setLangOpen(false); languageButton.current?.focus(); }
        else if (open) { setOpen(false); menuButton.current?.focus(); }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) { setOpen(false); setLangOpen(false); }
      }}>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <Link
          href={l(locale, "/")}
          className="flex items-end gap-1 font-display tracking-tight"
          onClick={() => setOpen(false)}
        >
          <span className="text-lg font-extrabold leading-none"><span className="text-[#ffae20]">K</span><span className="text-[#2497c9]">SPOT</span></span>
          <span className="pb-px text-[8px] font-bold leading-none tracking-[0.16em] text-[#176482] uppercase">
            Korea Lens
          </span>
        </Link>

        <nav aria-label={labels.navigation} className="hidden items-center gap-5 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={l(locale, item.href)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-[13px] font-semibold transition-colors hover:text-indigo ${
                isActive(item.href) ? "text-indigo" : "text-ink-soft"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            href={l(locale, "/saved")}
            className="relative flex h-11 w-11 items-center justify-center rounded-[8px] text-ink-soft hover:bg-band"
            aria-label={dict.saved}
          >
            <Icon name="heart" />
            {wishes > 0 ? (
              <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo px-1 text-[9px] font-bold text-white">
                {wishes}
              </span>
            ) : null}
          </Link>

          {PUBLISHED_LOCALES.length > 1 ? (
          <div className="relative">
            <button
              type="button"
              ref={languageButton}
              onClick={() => { setLangOpen((v) => !v); setOpen(false); }}
              className="flex h-11 items-center gap-1 rounded-[8px] px-2 text-[13px] font-semibold text-ink-soft hover:bg-band"
              aria-label={labels.language}
              aria-expanded={langOpen}
              aria-controls="language-navigation"
            >
              <Icon name="globe" />
              <span className="hidden sm:inline">{LOCALE_LABELS[locale]}</span>
              <Icon name="chevron" size={14} />
            </button>
            {langOpen ? (
              <div id="language-navigation" className="absolute right-0 mt-1 w-36 rounded-[8px] border border-line bg-paper py-1 shadow-lg">
                {PUBLISHED_LOCALES.map((loc) => (
                  <Link
                    key={loc}
                    href={`/${loc}${rest === "/" ? "" : rest}`}
                    lang={loc}
                    hrefLang={loc}
                    aria-current={loc === locale ? "true" : undefined}
                    onClick={() => setLangOpen(false)}
                    className={`flex min-h-11 items-center px-3 py-1.5 text-[13px] font-medium hover:bg-band ${
                      loc === locale ? "text-indigo" : "text-ink-soft"
                    }`}
                  >
                    {LOCALE_LABELS[loc]}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          ) : null}

          <Link
            href={l(locale, "/planner")}
            className="hidden rounded-[8px] bg-indigo px-3.5 py-2 text-[13px] font-bold text-white transition-colors hover:bg-indigo-deep sm:block"
          >
            {dict.planner}
          </Link>

          <button
            type="button"
            ref={menuButton}
            aria-label={labels.menu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center rounded-[8px] text-ink-soft hover:bg-band lg:hidden"
            onClick={() => { setOpen((v) => !v); setLangOpen(false); }}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-navigation" aria-label={labels.navigation} className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-line bg-paper px-4 pb-4 lg:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={l(locale, item.href)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="block border-b border-line py-2.5 text-sm font-semibold text-ink-soft"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={l(locale, "/planner")}
            className="mt-3 block rounded-[8px] bg-indigo px-4 py-2.5 text-center text-sm font-bold text-white"
            onClick={() => setOpen(false)}
          >
            {dict.planner}
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
