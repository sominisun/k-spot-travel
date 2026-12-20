import type { Metadata } from 'next';
import TravelDesk from './TravelDesk';
export const metadata: Metadata = { title: 'K-SPOT · From your screen to Seoul — design preview', robots: { index: false, follow: false } };
export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { view } = await searchParams;
  return <TravelDesk initialView={view === 'traveler-days' ? 'Traveler days' : view === 'edition' ? 'Inside the edition' : 'Your day'} />;
}
