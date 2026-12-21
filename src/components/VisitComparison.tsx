import { taiwanCopy } from "@/i18n/traditional";
import Link from 'next/link';
import { l, type Locale } from '@/i18n/config';
import { COMPARISON_COPY, comparisonVisits } from '@/data/visit-comparison';
import { getShow } from '@/lib/data';
import { lShow } from '@/lib/localize';
import styles from './VisitComparison.module.css';

export function VisitComparison({ locale, slugs }: { locale: Locale; slugs: string[] }) {
  const visits = comparisonVisits(locale, slugs);
  if (!visits.length) return null;
  const c = COMPARISON_COPY[locale].labels;
  const from = { en: 'from ', ko: '약 ', ja: '目安 ', zh: '约 ', "zh-hant": taiwanCopy('约 '), es: 'desde ' }[locale];
  return <section id="compare-visits" className={styles.section} aria-labelledby="compare-visits-title">
    <h2 id="compare-visits-title">{c.title}</h2>
    <p className={styles.intro}>{c.intro}</p>
    <a href="#all-stories" className={styles.skip}>{c.all} ↓</a>
    <p className={styles.note}>{c.note}</p>
    <div className={styles.grid}>
      {visits.map(visit => <article key={visit.slug} data-compare-visit={visit.slug} className={styles.card}>
        <h3>{lShow(getShow(visit.slug)!, locale).title}</h3>
        <dl>
          <div><dt>{c.time}</dt><dd><strong>{visit.time}</strong><span>{visit.basis}</span></dd></div>
          <div><dt>{c.budget}</dt><dd><strong>{visit.from ? from : ''}₩{visit.budget.map(value => value.toLocaleString('en-US')).join('–')}</strong></dd></div>
          <div><dt>{c.weather}</dt><dd>{visit.weather}</dd></div>
        </dl>
        {visit.notice && <p className={styles.notice}>{visit.notice}</p>}
        <details className={styles.details}>
          <summary>{c.details}</summary>
          <p>{visit.travel.allowance}</p>
          <p>{visit.travel.budget}</p>
          <p><strong>{visit.travel.labels[1]}</strong><br />{visit.travel.return}</p>
          <p>{c.checked} · {visit.checkedAt}</p>
        </details>
        <div className={styles.actions}>
          <Link href={l(locale, visit.href)}>{c.open} →<span className="sr-only"> · {lShow(getShow(visit.slug)!, locale).title}</span></Link>
          <Link href={l(locale, visit.alternativeHref)}>{visit.alternative} →</Link>
        </div>
      </article>)}
    </div>
  </section>;
}
