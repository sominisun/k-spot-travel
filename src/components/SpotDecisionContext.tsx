import { isScreenVisit } from "@/data/screen-visits";
import { taiwanCopy } from "@/i18n/traditional";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { l } from "@/i18n/config";
import type { KoreaLensRecord } from "@/data/korea-lens";
import { isBasicVisit } from "@/data/basic-visit-travel";
import { lensVisitHref } from "@/lib/lens-links";
import { CoursePracticalBrief } from "./CoursePracticalBrief";
import { VisitDecisionBrief } from "./VisitDecisionBrief";

const COPY = {
  en: { why: "Why include this place?", decision: "Decide before going", exact: "Filming connection", cultural: "Cultural context · not a confirmed filming spot", editorial: "Editorial pairing · not a confirmed filming spot", source: "Evidence for this place", route: "Include it in this visit", scope: "The following return, budget and weather advice covers the selected visit below, not just admission to this place. Open the full visit to choose another option.", options: "Compare visit options", practical: "Return, costs and weather for this visit" },
  ko: { why: "이 장소를 넣는 이유", decision: "가기 전 판단할 점", exact: "촬영 연결 근거", cultural: "문화 맥락 · 촬영지 확인 아님", editorial: "편집 추천 · 촬영지 확인 아님", source: "이 장소의 연결 근거", route: "이 방문 코스에 넣기", scope: "아래 귀환·비용·날씨 안내는 표시된 방문 코스 전체 기준이며, 이 장소 한 곳의 입장료나 소요시간이 아닙니다. 다른 선택지는 전체 방문 페이지에서 비교하세요.", options: "방문 선택지 비교", practical: "이 코스의 귀환·비용·날씨 안내" },
  ja: { why: "この場所を選ぶ理由", decision: "出発前に判断すること", exact: "撮影とのつながり", cultural: "文化的背景・撮影地として未確認", editorial: "編集上の提案・撮影地として未確認", source: "この場所の根拠", route: "この訪問コースに入れる", scope: "以下の帰路・予算・天候の案内は表示された訪問コース全体のもので、この場所だけの入場料や所要時間ではありません。別の選択肢は訪問ページで比較してください。", options: "訪問の選択肢を比較", practical: "このコースの帰路・費用・天候" },
  zh: { why: "为什么加入这一站？", decision: "出发前的判断", exact: "拍摄关联", cultural: "文化背景 · 非已确认取景地", editorial: "编辑搭配 · 非已确认取景地", source: "此地点的关联证据", route: "加入这个游览方案", scope: "下方返程、费用与天气建议适用于所列游览方案整体，并非此地点的单独门票或停留时间。其他选项请在完整游览页面比较。", options: "比较游览选项", practical: "此方案的返程、费用与天气" }, "zh-hant": taiwanCopy({ why: "为什么加入这一站？", decision: "出发前的判断", exact: "拍摄关联", cultural: "文化背景 · 非已确认取景地", editorial: "编辑搭配 · 非已确认取景地", source: "此地点的关联证据", route: "加入这个游览方案", scope: "下方返程、费用与天气建议适用于所列游览方案整体，并非此地点的单独门票或停留时间。其他选项请在完整游览页面比较。", options: "比较游览选项", practical: "此方案的返程、费用与天气" }),
  es: { why: "¿Por qué incluir este lugar?", decision: "Decide antes de ir", exact: "Relación con el rodaje", cultural: "Contexto cultural · no es un rodaje confirmado", editorial: "Propuesta editorial · no es un rodaje confirmado", source: "Evidencia de este lugar", route: "Incluirlo en esta visita", scope: "La vuelta, el presupuesto y las alternativas por tiempo se refieren a la visita completa indicada, no solo a la entrada o duración de este lugar. Compara otras opciones en la visita completa.", options: "Comparar opciones de visita", practical: "Vuelta, costes y tiempo de esta visita" },
};

export function SpotDecisionContext({ lens, placeSlug, locale }: { lens: KoreaLensRecord; placeSlug: string; locale: Locale }) {
  const experience = lens.experiences.find(item => item.placeSlug === placeSlug);
  if (!experience) return null;
  const choices = lens.choices.filter(choice => choice.experienceIds.includes(experience.id));
  const choice = choices[0];
  if (!choice) return null;
  const place = lens.places.find(item => item.slug === placeSlug);
  const sourceIds = new Set([...experience.evidenceIds, ...(place?.officialSourceIds ?? [])]);
  const evidence = lens.evidence.filter(item => sourceIds.has(item.id));
  const c = COPY[locale];
  return <div data-spot-decision={lens.slug} className="mt-3 text-sm leading-relaxed text-ink-soft">
    <p className="font-semibold text-celadon">{c[experience.connectionType === "exact" ? "exact" : experience.connectionType === "cultural-context" ? "cultural" : "editorial"]}</p>
    <h3 className="mt-3 font-bold text-ink">{c.why}</h3><p>{experience.whyHere}</p>
    <h3 className="mt-3 font-bold text-ink">{c.decision}</h3><p>{experience.travelerDecision}</p>
    <details className="mt-3 border-t border-line pt-2">
      <summary className="cursor-pointer py-2 font-semibold text-indigo">{c.practical} · {choice.label}</summary>
      <p className="mt-2">{c.scope}</p>
      <p className="mt-2 font-semibold">{choice.label} · {choice.durationLabel}</p><p>{choice.routeSummary}</p>
      {isBasicVisit(lens.slug) || isScreenVisit(lens.slug)
        ? <VisitDecisionBrief slug={lens.slug} locale={locale} selected={{ time: choice.durationLabel, journey: choice.routeSummary, planB: choice.choiceNote, choiceId: choice.id }} />
        : <CoursePracticalBrief lens={lens} choice={choice} locale={locale} titleId={`spot-course-${lens.slug}-${placeSlug}`} />}
    </details>
    <div className="mt-3"><p className="font-semibold text-ink">{c.options}</p><ul>{choices.map(option => <li key={option.id}>
      <Link className="inline-block py-2 font-semibold text-indigo underline underline-offset-4" href={l(locale, lensVisitHref(lens.slug, option.id, placeSlug))}>{option.label} · {option.durationLabel} →</Link>
    </li>)}</ul></div>
    <details className="mt-2 text-xs text-ink-faint"><summary className="cursor-pointer py-2 font-semibold">{c.source}</summary>
      <ul>{evidence.map(item => <li key={item.id} className="py-1"><a className="inline-block py-2 underline underline-offset-4" href={item.url} target="_blank" rel="noopener noreferrer" lang={item.language}>{item.publisher} · {item.title}</a> · {item.accessedAt}</li>)}</ul>
    </details>
  </div>;
}
