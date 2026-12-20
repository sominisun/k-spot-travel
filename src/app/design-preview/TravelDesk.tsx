'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import TravelerDays from './TravelerDays';
import DayIntroduction from './DayIntroduction';
import EditionReview from './EditionReview';
import { screenConnections } from './screen-connections';
import { oldSeoulEdition as edition } from '@/data/old-seoul-edition';
import styles from './TravelDesk.module.css';

const KEY = 'kspot-design-preview-day';
const subscribe = (callback: () => void) => { window.addEventListener('storage', callback); window.addEventListener('demo-save', callback); return () => { window.removeEventListener('storage', callback); window.removeEventListener('demo-save', callback); }; };
const snapshot = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
const empty = () => '';
const stopLabels = ['Palace & stonewall', 'Hanok streets', 'A market lunch', 'Vincenzo’s Seoul'];
const shortNames = ['Deoksugung', 'Bukchon', 'Gwangjang', 'Sewoon Arcade'];
const screen = ['Editor’s pairing', 'True Beauty', 'Street Food', 'Vincenzo'];
const views = ['Your day', 'Inside the edition', 'Traveler days', 'My saved day'] as const;
type View = typeof views[number];
function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function TravelDesk({ initialView = 'Your day' }: { initialView?: View }) {
  const [view, setView] = useState<View>(initialView);
  const [stop, setStop] = useState(1);
  const [selectedStory, setSelectedStory] = useState(0);
  const [condition, setCondition] = useState<'normal' | 'rain' | 'sunday'>('normal');
  const [notes, setNotes] = useState(false);
  const [notice, setNotice] = useState('');
  const stored = useSyncExternalStore(subscribe, snapshot, empty);
  const detail = useRef<HTMLElement>(null);
  const pendingStop = useRef<number | null>(null);
  const pendingTop = useRef(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (view === 'Your day' && pendingStop.current !== null) {
      detail.current?.scrollIntoView({ block: 'start' });
      detail.current?.focus({ preventScroll: true });
      pendingStop.current = null;
      pendingTop.current = false;
    } else if (pendingTop.current) {
      title.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
      pendingTop.current = false;
    }
  }, [view]);
  const saved = stored !== '';
  const visited = stored === 'visited';
  const activeStop = edition.stops[stop];
  const mapHref = `https://map.naver.com/p/search/${encodeURIComponent(activeStop.naverQuery)}`;
  function persist(value: string) {
    try { if (value) localStorage.setItem(KEY, value); else localStorage.removeItem(KEY); window.dispatchEvent(new Event('demo-save')); setNotice(value === 'visited' ? 'Visit recorded on this browser.' : value ? 'Your Seoul day is saved on this browser.' : 'Removed from your saved days.'); }
    catch { setNotice('This browser cannot save locally. You can still explore this day.'); }
  }
  function goToStop(index: number) { setStop(index); detail.current?.focus({ preventScroll: true }); detail.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' }); }
  function changeView(next: View) {
    if (next === view) { window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    pendingTop.current = true; setView(next);
  }
  function openTravelerRoute(index: number) { pendingStop.current = index; setStop(index); setView('Your day'); }
  const connection = screenConnections.find(item => item.stop === stop);
  const isProduct = view === 'Inside the edition';
  return <div className={styles.page}>
    <a className={styles.skip} href="#trip-desk">Skip to your day</a>
    <div className={styles.previewBar}><span>STRUCTURE REVIEW · 03</span><button onClick={() => setNotes(!notes)} aria-expanded={notes}>{notes ? '시연 설명 닫기' : '어떻게 달라졌나요?'} <span aria-hidden="true">＋</span></button></div>
    {notes && <aside className={styles.notes} lang="ko"><strong>빠르게 판단하고, 필요한 만큼만 펼쳐보기</strong><p>작품·한국 콘텐츠의 매력 → 실제 장소와 문화 → 내 하루 → 다녀온 기록으로 연결합니다. 사진과 짧은 요약을 중심으로, 실제 촬영 근거와 편집자의 제안을 구분합니다.</p><p>기존 상품 데이터로 만든 독립 시안입니다. 여행자 카드에는 편집 예시임을 표시했습니다. 기록 작성은 개인 초안의 사진·본문 미리보기와 텍스트 저장까지 동작하며, 공개 게시·보상·실제 결제·방문자 분석은 연결하지 않았습니다.</p></aside>}
    <header className={styles.header}>
      <Link href="/en" className={styles.logo} aria-label="K-SPOT home"><span><b>K</b>SPOT</span><small>KOREA LENS</small></Link>
      <nav aria-label="Preview navigation"><Link href="/en/shows">Screen-inspired trips</Link><Link href="/en/spots">Places</Link><button onClick={() => changeView('Inside the edition')}>Trip Editions</button></nav>
      <button className={styles.savedButton} onClick={() => changeView('My saved day')}><span aria-hidden="true">{saved ? '♥' : '♡'}</span> My Lens <small>{saved ? '1' : '0'}</small></button>
    </header>
    <main className={styles.main} id="trip-desk">
      <div className={styles.intro}><div><p className={styles.eyebrow}>FROM YOUR SCREEN. INTO YOUR DAY.</p><h1 ref={title} tabIndex={-1}>From your screen to Seoul.</h1></div><p>Loved the story? Find its places.<br />Stay for the culture around them.</p></div>
      <div className={styles.viewBar} role="group" aria-label="Choose preview screen">{views.map((label, i) => <button key={label} aria-pressed={view === label} onClick={() => changeView(label)}><span>0{i + 1}</span>{label}{label === 'My saved day' && saved ? ' · 1' : ''}</button>)}<span className={styles.editionNo}>SEOUL FIELD EDITION / 01</span></div>
      <TravelerDays hidden={view !== 'Traveler days'} saved={saved} onSave={() => persist(saved ? '' : 'saved')} onRoute={openTravelerRoute} onEdition={() => changeView('Inside the edition')} />
      {view === 'Traveler days' ? null : view === 'My saved day' ? <section className={styles.savedPanel} aria-label="Saved day">
        <div><p className={styles.eyebrow}>MY KOREA LENS</p><h2>{saved ? 'A plan now. A memory later.' : 'Keep a little Seoul for later.'}</h2><p>{saved ? 'Your day, its places and the practical details stay together.' : 'Save the day you like. Come back to its route whenever you’re ready.'}</p></div>
        {saved ? <article className={styles.savedCard}><Image unoptimized src="/photos/editorial/bukchon-hanok-village.jpg" alt="Hanok rooftops in Bukchon" width={560} height={360} /><div><span className={styles.tag}>{visited ? '✓ VISITED' : '♡ WANT TO GO'}</span><h3>Old Seoul on Screen</h3><p>Full day · walking + subway · 4 stops</p><div className={styles.savedActions}><button className={styles.primary} onClick={() => changeView('Your day')}>Open my day <Arrow /></button><button className={styles.secondary} onClick={() => persist(visited ? 'saved' : 'visited')}>{visited ? 'Mark as want to go' : 'Mark as visited'}</button><button className={styles.textButton} onClick={() => persist('')}>Remove</button></div></div></article> : <button className={styles.primary} onClick={() => changeView('Your day')}>Explore this Seoul day <Arrow /></button>}
        <p className={styles.fine}>Preview storage: this browser only. Photo: Basile Morin · Wikimedia Commons · CC BY-SA 4.0.</p>
      </section> : <>
      {isProduct ? <EditionReview /> : <DayIntroduction selected={selectedStory} onStory={setSelectedStory} saved={saved} onSave={() => persist(saved ? '' : 'saved')} onRoute={goToStop} onEdition={() => changeView('Inside the edition')} />}
      {!isProduct && <>
      <section className={styles.route} ref={detail} tabIndex={-1} aria-label="Four-stop route">
        <div className={styles.routeHeading}><div><p className={styles.eyebrow}>A DAY, NOT A CHECKLIST</p><h2>Four stops. One good day.</h2></div><span>City Hall → Jongno → Euljiro</span></div>
        <div className={styles.stopList} role="group" aria-label="Select a stop">{edition.stops.map((item, index) => <button key={item.name} aria-pressed={stop === index} onClick={() => setStop(index)}><span className={styles.stopNumber}>0{index + 1}</span><div><small>{item.arrival} · {screen[index]}</small><strong>{shortNames[index]}</strong><span>{stopLabels[index]}</span></div><span className={styles.stopArrow} aria-hidden="true">↗</span></button>)}</div>
        <div className={styles.screenContext} aria-live="polite"><div><span className={styles.tag}>{connection ? `${connection.title} · ${connection.label}` : "EDITOR’S PAIRING"}</span><p>{connection?.connection || "Deoksugung opens the day with old Seoul’s history. It is an editorial pairing, not a claimed location from these titles."}</p>{connection && <a href={connection.source} target="_blank" rel="noreferrer">Official screen connection ↗</a>}</div><div><strong>Beyond the screen</strong><p>{connection?.culture || "Notice the contrast between Korean palace buildings and Western architecture before continuing into the public streets."}</p></div></div>
        <div className={styles.stopDetail} aria-live="polite"><div><span className={styles.tag}>{activeStop.connection}</span><h3>{activeStop.koreanName}</h3><p>{activeStop.entrance}</p><p className={styles.fine}>{activeStop.stay} suggested · {activeStop.price}</p></div><div><strong>Before you go</strong><p>{activeStop.hours}</p><a className={styles.mapButton} href={mapHref} target="_blank" rel="noreferrer">Open {shortNames[stop]} in Naver Map <Arrow /></a></div></div>
        <div className={styles.contingency}><div><strong>A change of plans?</strong><div role="group" aria-label="Day conditions">{(['normal', 'rain', 'sunday'] as const).map(c => <button key={c} aria-pressed={condition === c} onClick={() => setCondition(c)}>{c === 'normal' ? 'The usual day' : c === 'rain' ? 'If it rains' : 'On a Sunday'}</button>)}</div></div><p aria-live="polite">{condition === 'normal' ? 'Start at City Hall. Keep Bukchon to the daytime public-street route; leave room for a seated market lunch.' : edition.variants[condition]}</p></div>
      </section>
      <aside className={styles.travelerTeaser}><div><p className={styles.eyebrow}>AFTER THE SCREEN. AFTER YOUR TRIP.</p><h2>What did you find beyond the scene?</h2><p>A photo, your route, something you learned about Korea. Keep them together.</p></div><button className={styles.secondary} onClick={() => changeView('Traveler days')}>Explore traveler days ↗</button></aside>
      </>}
      </>}
      <div role="status" className={styles.notice}>{notice}</div>
      <details id="source-notes" className={styles.sources}><summary>Sources, photo credits & what this preview demonstrates <span>＋</span></summary><div><p>Uses the current Old Seoul on Screen edition, version {edition.product.version}, source check dated {edition.product.verifiedOn}. This design preview does not constitute a fresh operating-hours check. Recheck official notices before travel.</p><p>Deoksugung is an editorial pairing. The other stops’ screen connections are described in the linked tourism sources. Photography shows the area, not necessarily an exact filming frame.</p><ul>{edition.sources.map(source => <li key={source.url}><a href={source.url.includes("vcontsId=138100") ? screenConnections[0].source : source.url} target="_blank" rel="noreferrer">{source.title} ↗</a></li>)}</ul><p lang="ko">시연: 사진 전환 · 장소 선택 · 지도 연결 · 로컬 저장/방문 상태 · PDF 샘플 확대. 기존 사이트의 폰트와 색상, 사진 프레임을 유지하고 정보 우선순위만 조정한 제안입니다.</p></div></details>
      <footer className={styles.footer}><strong>A little screen magic. A real Korean day.</strong><span>K-SPOT KOREA LENS · LOCAL DESIGN PREVIEW</span></footer>
    </main>

  </div>;
}
