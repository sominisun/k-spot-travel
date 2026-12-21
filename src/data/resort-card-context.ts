import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from "@/i18n/config";

const COPY: Record<Locale, { inferno: string; king: string }> = {
  en: { inferno: 'Paradise City · “Paradise” resort setting', king: 'Paradise City · 100th-anniversary celebration setting' },
  ko: { inferno: '파라다이스시티 · ‘천국도’ 리조트', king: '파라다이스시티 · 100주년 행사 촬영지' },
  ja: { inferno: 'パラダイスシティ · 「天国島」のリゾート', king: 'パラダイスシティ · 100周年記念行事のロケ地' },
  zh: { inferno: '百乐达斯城 · “天堂岛”度假村取景地', king: '百乐达斯城 · 100周年庆典取景地' }, "zh-hant": taiwanCopy({ inferno: '百乐达斯城 · “天堂岛”度假村取景地', king: '百乐达斯城 · 100周年庆典取景地' }),
  es: { inferno: 'Paradise City · resort del «paraíso»', king: 'Paradise City · escenario del centenario' },
};

export function resortCardContext(slug: string, locale: Locale) {
  return slug === 'singles-inferno' ? COPY[locale].inferno : slug === 'king-the-land' ? COPY[locale].king : undefined;
}
