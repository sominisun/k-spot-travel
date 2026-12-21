import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import { DISCOVERY_COPY } from '@/lib/discovery-copy';
import styles from './DiscoveryFilters.module.css';

type Field = { name: string; label: string; value: string; options: { value: string; label: string }[] };
export function DiscoveryFilters({ locale, action, query, queryLabel, fields }: { locale: Locale; action: string; query: string; queryLabel: string; fields: Field[] }) {
  const copy = DISCOVERY_COPY[locale];
  return <form action={action} method="get" role="search" className={styles.filters}>
    <label className={styles.query} htmlFor="discovery-query">{queryLabel}<input key={query} id="discovery-query" name="q" type="search" defaultValue={query} maxLength={120} /></label>
    {fields.map((field) => <label key={field.name} htmlFor={`discovery-${field.name}`}>{field.label}<select key={field.value} id={`discovery-${field.name}`} name={field.name} defaultValue={field.value}>
      <option value="">{copy.all}</option>
      {field.value && !field.options.some((o) => o.value === field.value) && <option value={field.value}>{copy.unknown}: {field.value}</option>}
      {field.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select></label>)}
    <button type="submit">{copy.apply}</button><Link href={action}>{copy.clear}</Link>
  </form>;
}
