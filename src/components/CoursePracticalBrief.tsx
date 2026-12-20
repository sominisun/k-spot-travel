import type { Locale } from "@/i18n/config";
import type { KoreaLensRecord, LensChoice } from "@/data/korea-lens";
import { getCoursePractical, practicalHubName } from "@/data/course-practical";

export function CoursePracticalBrief({ lens, choice, locale, titleId = "course-practical-title" }: { lens: KoreaLensRecord; choice: LensChoice; locale: Locale; titleId?: string }) {
  const info = getCoursePractical(lens, choice, locale);
  if (!info) return null;
  const c = info.copy;
  const search = (q: string) => `https://map.naver.com/p/search/${encodeURIComponent(q)}`;
  const hub = (s: string) => s.endsWith("숙소") ? c.accommodation : practicalHubName(s, locale);
  return <section data-course-practical={choice.id} className="my-6 rounded-[8px] border border-line bg-white p-5 sm:p-6" aria-labelledby={titleId}>
    <h2 id={titleId} className="font-display text-xl font-bold text-ink">{c.title}</h2>
    <dl className="mt-4 grid gap-5 text-sm leading-relaxed text-ink-soft sm:grid-cols-2">
      <div><dt className="font-bold text-ink">{c.start}</dt><dd>{hub(info.hub)} → {info.start.label}<p>{c.go}</p><a className="inline-block py-3 underline underline-offset-4" href={search(info.start.query)} target="_blank" rel="noopener noreferrer">{c.map} ↗</a></dd></div>
      <div><dt className="font-bold text-ink">{c.finish}</dt><dd>{info.finish.label} → {hub(info.returnHub)}<p>{c.return}</p><a className="inline-block py-3 underline underline-offset-4" href={search(info.returnHub.endsWith("숙소") ? info.finish.query : info.returnHub)} target="_blank" rel="noopener noreferrer">{info.returnHub.endsWith("숙소") ? c.map : c.back} ↗</a></dd></div>
      <div><dt className="font-bold text-ink">{c.time} · {choice.durationLabel}</dt><dd>{c[info.access === "city" ? "local" : info.access]}</dd></div>
      <div><dt className="font-bold text-ink">{c.weather}</dt><dd>{c.weatherCopy[info.weather]}</dd></div>
    </dl>
    {info.accessNote && <p className="mt-4 text-sm leading-relaxed text-ink-soft">{info.accessNote.text} <a className="underline" href={info.accessNote.url} target="_blank" rel="noopener noreferrer">{info.accessNote.label} ↗</a> · {info.accessNote.checkedAt}</p>}
    <details className="mt-4 border-t border-line pt-3 text-sm leading-relaxed text-ink-soft" data-course-budget>
      <summary className="cursor-pointer py-2 font-semibold text-ink">{c.budget}</summary>
      <p>{info.weather === "booking" ? c.booking : c.food}</p><p>{c.cost}</p>
      {info.admissions.length ? <ul className="mt-3 space-y-2">{info.admissions.map((fact,i) => <li key={`${fact.sourceId}-${i}`}><strong>{fact.place}</strong>: {fact.value} · {fact.checkedAt}</li>)}</ul> : <p>{c.noAdmission}</p>}
    </details>
    <details className="mt-2 text-xs leading-relaxed text-ink-faint"><summary className="cursor-pointer py-2 font-semibold">{c.source}</summary><p>{c.basis}</p><ul>{info.sources.map(s => <li key={s.id}><a className="inline-block py-2 underline" href={s.url} target="_blank" rel="noopener noreferrer">{s.publisher} · {s.title}</a> · {s.accessedAt}</li>)}</ul></details>
  </section>;
}
