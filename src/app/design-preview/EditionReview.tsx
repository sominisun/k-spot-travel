'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import data from './edition-review.json';
import s from './EditionReview.module.css';

const pages = [
  { title: 'Map', question: 'Where will the day take me?', value: 'See the places in relation to each other, then open the right map.', before: 'The current day-map page is a vertical timeline. It does not show the places’ relative positions.', original: 'current-map.png' },
  { title: 'Transfers', question: 'How do I get to the next stop?', value: 'See the lines, change station and arrival point. Travel time and spare time are separate.', before: 'The current address cards offer QR codes. Transfer instructions are spread across other pages.', original: 'current-addresses.png' },
  { title: 'Plan B', question: 'What if my day changes?', value: 'Know what to replace, what to keep and what changes in your time or budget.', before: 'The current alternatives are short paragraphs. Their effect on the rest of the day is harder to compare.', original: 'current-alternatives.png' },
];
export default function EditionReview() {
  const [selected, setSelected] = useState(0);
  const [before, setBefore] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const page = pages[selected];
  const src = `/design-preview/edition/${before ? page.original : `review-${selected+1}.png`}`;
  return <section className={s.review} aria-label="Paid edition structure review">
    <div className={s.heading}><div><p>OLD SEOUL ON SCREEN / TRIP EDITION</p><h2>The day you can actually follow.</h2></div><span className={s.draft}>3-PAGE REVIEW<br />{' '}Separate from the sold PDF</span></div>
    <p className={s.promise}>The free day helps you choose. The edition should help you go: a route you can see, transfers you can follow and a plan you can change.</p>
    <div className={s.tabs} role="group" aria-label="Choose core edition page">{pages.map((item,i) => <button key={item.title} aria-pressed={selected === i} onClick={() => {setSelected(i);setBefore(false);}}><span>0{i+1}</span>{item.title}</button>)}</div>
    <div className={s.layout}>
      <div className={s.document}>
        <div className={s.compare} role="group" aria-label="Compare edition versions"><button aria-pressed={!before} onClick={() => setBefore(false)}>Proposed page</button><button aria-pressed={before} onClick={() => setBefore(true)}>Current PDF</button><button className={s.enlarge} onClick={() => dialog.current?.showModal()}>Enlarge ↗</button></div>
        <button className={s.paper} aria-label={`Enlarge ${before ? 'current' : 'proposed'} ${page.title} page`} onClick={() => dialog.current?.showModal()}><Image unoptimized src={src} width={754} height={1400} alt={`${before ? 'Current paid PDF' : 'Proposed review'}: ${page.title}`} /></button>
        <p className={s.caption}>{before ? page.before : 'New review page · Paperlogy + Pretendard · mobile portrait format'}</p>
      </div>
      <div className={s.explanation} aria-live="polite"><p className={s.kicker}>A QUESTION ANSWERED ON EACH PAGE</p><h3>{page.question}</h3><p>{page.value}</p>
        {selected === 0 ? <><div className={s.routeMini}>{['09:00 / Deoksugung','10:50 / Bukchon','13:00 / Gwangjang','14:35 / Sewoon'].map((item,i) => <div key={item}><b>{i+1}</b><span>{item}</span></div>)}</div><p className={s.note}>The diagram shows the area and visit order, not turn-by-turn streets. All four place names in the PDF open Naver Map.</p></> : selected === 1 ? <div className={s.details}>{data.transfers.map(leg => <details key={leg.label}><summary><span>{leg.label} · {leg.title}</span><b>{leg.allowance}</b></summary><p>{leg.steps}</p><p>{leg.arrival}</p><small>{leg.note}</small><a href={`https://map.naver.com/p/search/${encodeURIComponent(leg.query)}`} target="_blank" rel="noreferrer">Open {leg.korean} in Naver Map ↗</a></details>)}</div> : <div className={s.details}>{data.alternatives.map(item => <details key={item.id}><summary><span>{item.label}</span><b>{item.title}</b></summary><p>{item.replace}</p><p>{item.keep}</p><p><strong>{item.impact}</strong></p><small>{item.guard}</small><a href={`https://map.naver.com/p/search/${encodeURIComponent(item.query)}`} target="_blank" rel="noreferrer">Open the alternative in Naver Map ↗</a>{item.source && <a href={item.source} target="_blank" rel="noreferrer">Check official visiting rules ↗</a>}</details>)}</div>}
        <div className={s.purchaseEvidence}><h4>What the paid edition must earn</h4><p>Less route research, fewer transfer guesses and a usable fallback. Photos and story context support those decisions.</p><dl><div><dt>Free My Korea Lens</dt><dd>Choose the day · save places · open maps</dd></div><div><dt>Trip Edition · $4.90</dt><dd>Timed transfers · address cards · alternatives · portable PDF</dd></div></dl></div>
        <a className={s.primary} href="/design-preview/edition/old-seoul-core-pages-review.pdf" target="_blank" rel="noreferrer">Open all 3 review pages ↗</a>
        <Link className={s.currentProduct} href="/en/editions/old-seoul-on-screen">View the current 10-page product ↗</Link>
        <p className={s.note}>These proposed pages are not yet included in the paid download. Current route data: 09 Sep 2026. Museum and Bukchon restrictions rechecked: 16 Sep 2026. Travel times remain planning allowances.</p>
      </div>
    </div>
    <dialog ref={dialog} className={s.dialog} aria-label="Edition page enlarged"><div><strong>{before ? 'Current' : 'Proposed'} / {page.title}</strong><button onClick={() => dialog.current?.close()}>Close ×</button></div><Image unoptimized src={src} width={754} height={1400} alt={`Full ${page.title} page`} /></dialog>
  </section>;
}
