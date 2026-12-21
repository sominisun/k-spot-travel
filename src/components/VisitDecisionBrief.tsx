import { checkedAt, isScreenVisit, screenConfig, screenCopy } from "@/data/screen-visits";
import { taiwanCopy } from "@/i18n/traditional";
import { getBasicReview } from "@/lib/localize-basic-visit";
import { getBasicTravel } from "@/data/basic-visit-travel";
import review from "@/data/basic-guide-review.json";
import type { Locale } from "@/i18n/config";
const LABELS = {
  en: ["Does this visit fit your trip?", "Time to allow", "Start → finish", "What to budget", "If plans change", "Before you go", "Checked sources"],
  ko: ["내 여행에 맞는 방문인가요?", "필요한 시간", "출발 → 마무리", "비용 범위", "계획이 바뀌면", "방문 전 확인", "확인한 출처"],
  ja: ["旅程に合う訪問ですか？", "所要時間", "出発 → 終点", "予算", "予定が変わったら", "訪問前に", "確認した出典"],
  zh: ["适合你的行程吗？", "预留时间", "起点 → 终点", "费用", "计划有变时", "出发前确认", "核查来源"], "zh-hant": taiwanCopy(["适合你的行程吗？", "预留时间", "起点 → 终点", "费用", "计划有变时", "出发前确认", "核查来源"]),
  es: ["¿Encaja en tu viaje?", "Tiempo previsto", "Inicio → final", "Presupuesto", "Si cambia el plan", "Antes de salir", "Fuentes consultadas"],
};
export function VisitDecisionBrief({ slug, locale, selected }: { slug: string; locale: Locale; selected?: { time: string; journey: string; planB: string; choiceId?: string } }) {
  const item = isScreenVisit(slug) ? screenCopy(slug, locale) : getBasicReview(slug, locale);
  const sources = isScreenVisit(slug) ? screenConfig[slug].evidence : review.sources;
  const travel = getBasicTravel(slug, locale, selected?.choiceId);
  if (!item) return null;
  const labels = LABELS[locale];
  return <section data-visit-brief={slug} className="my-6 rounded-[8px] border border-line bg-white p-5 sm:p-6" aria-labelledby={`visit-brief-${slug}`}>
    <h2 id={`visit-brief-${slug}`} className="font-display text-xl font-bold text-ink">{labels[0]}</h2>
    <p lang={travel ? locale : "en"} className="mt-2 font-semibold text-celadon">{item.hook}</p>
    <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
      {[selected?.time ?? item.time, selected?.journey ?? item.journey, item.cost, selected?.planB ?? item.planB].map((value, i) => <div key={labels[i + 1]}>
        <dt className="text-xs font-bold text-ink-faint">{labels[i + 1]}</dt>
        <dd lang={travel ? locale : "en"} className="mt-1 text-sm leading-relaxed text-ink-soft">{value}</dd>
      </div>)}
    </dl>
    <p className="mt-4 border-t border-line pt-3 text-sm leading-relaxed text-ink-soft"><strong>{labels[5]}: </strong><span lang={travel ? locale : "en"}>{item.limit}</span></p>
    {travel && <details data-travel-details className="mt-4 border-t border-line pt-3 text-sm text-ink-soft">
      <summary className="cursor-pointer py-2 font-semibold text-ink">{travel.labels[4]}</summary>
      <dl className="mt-3 space-y-4">{[travel.outbound, travel.return, travel.allowance, travel.budget].map((value, i) => <div key={travel.labels[i]}><dt className="font-semibold text-ink">{travel.labels[i]}</dt><dd className="mt-1 leading-relaxed">{value}</dd></div>)}</dl>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">{travel.links.map(link => <li key={link.label}><a href={link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{link.label} ↗</a></li>)}</ul>
    </details>}
    <details className="mt-3 text-xs text-ink-faint">
      <summary className="cursor-pointer py-2 font-semibold">{labels[6]} · {isScreenVisit(slug) ? checkedAt : review.checkedAt}</summary>
      <ul className="mt-2 space-y-2">{sources.filter(source => item.sourceIds.includes(source.id)).map(source => <li key={source.id}><a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" lang={source.language}>{source.publisher} · {source.title}</a></li>)}</ul>
    </details>
  </section>;
}
