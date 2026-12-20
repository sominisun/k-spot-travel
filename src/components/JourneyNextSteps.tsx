import Link from 'next/link';
import { l, type Locale } from '@/i18n/config';
import { taiwanCopy } from '@/i18n/traditional';
import { allArticles, getRoute } from '@/lib/data';
import { lArticle, lRoute } from '@/lib/localize';

const COPY = {
  en: { title: 'Continue planning this visit', route: 'Free itinerary', guide: 'Travel preparation', scope: 'These itineraries are optional plans, not bookings. Price each meal and transfer separately; a listed time does not confirm a table.' },
  ko: { title: '이 방문의 다음 준비', route: '무료 코스', guide: '여행 준비', scope: '코스는 선택 가능한 일정안이며 예약 상품이 아닙니다. 식사·이동 비용은 각각 계산하고, 일정표 시각을 확정된 식당 예약으로 보지 마세요.' },
  ja: { title: 'この訪問の次の準備', route: '無料コース', guide: '旅行準備', scope: 'コースは任意の行程案で予約商品ではありません。食事・移動費は別々に計算し、予定時刻を予約確定とみなさないでください。' },
  zh: { title: '继续准备这次游览', route: '免费路线', guide: '旅行准备', scope: '路线是可选行程方案，不是预约产品。餐费和交通分别计算，时间表上的时刻不代表餐位已确认。' },
  es: { title: 'Sigue preparando esta visita', route: 'Itinerario gratuito', guide: 'Preparación del viaje', scope: 'Son planes opcionales, no reservas. Calcula comidas y traslados por separado; una hora en el itinerario no confirma una mesa.' },
};
export function JourneyNextSteps({locale, routes = [], guides}: {locale: Locale; routes?: string[]; guides: string[]}) {
  const copy = locale === 'zh-hant' ? taiwanCopy(COPY.zh) : COPY[locale];
  const routeLinks = routes.flatMap(slug => {
    const source = getRoute(slug);
    return source ? [{href: `/routes/${slug}`, title: lRoute(source, locale).title, category: copy.route}] : [];
  });
  const guideLinks = guides.flatMap(slug => {
    const source = allArticles.find(article => article.slug === slug);
    return source ? [{href: `/guide/${slug}`, title: lArticle(source, locale).title, category: copy.guide}] : [];
  });
  return <section data-journey-next className="mt-8 border-t border-line pt-6">
    <h2 className="font-display text-xl font-bold">{copy.title}</h2>
    {routeLinks.length > 0 && <p className="mt-2 text-sm leading-relaxed text-ink-soft">{copy.scope}</p>}
    <ul className="mt-3 space-y-2">{[...routeLinks, ...guideLinks].map(item => <li key={item.href}>
      <Link href={l(locale, item.href)} className="inline-block py-2 text-sm font-bold text-indigo underline underline-offset-4"><span className="text-ink-soft">{item.category} · </span>{item.title} →</Link>
    </li>)}</ul>
  </section>;
}
