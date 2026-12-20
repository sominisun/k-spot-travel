'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { oldSeoulEdition as edition } from '@/data/old-seoul-edition';
import { screenConnections } from './screen-connections';
import styles from './TravelerDays.module.css';

type Draft = {
  name: string; title: string; inspiration: string; spark: string; city: string;
  date: string; hours: string; cost: string; discovery: string; tip: string; stops: string[];
};
type Photo = { url: string; name: string; caption: string };
type Panel = 'browse' | 'example' | 'write' | 'draft';
const DRAFT_KEY = 'kspot-traveler-day-preview-v1';
const initialDraft: Draft = { name: '', title: '', inspiration: '', spark: '', city: 'Seoul', date: '', hours: '', cost: '', discovery: '', tip: '', stops: ['', '', ''] };
function readDraft(): Draft | null {
  try {
    const value = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    if (!value || !Object.keys(initialDraft).filter(k => k !== 'stops').every(k => typeof value[k] === 'string') || !Array.isArray(value.stops) || value.stops.length !== 3 || !value.stops.every((s: unknown) => typeof s === 'string')) return null;
    return value as Draft;
  } catch { return null; }
}

export default function TravelerDays({ hidden, saved, onSave, onRoute, onEdition }: {
  hidden: boolean; saved: boolean; onSave: () => void; onRoute: (stop: number) => void; onEdition: () => void;
}) {
  const [panel, setPanel] = useState<Panel>('browse');
  const [draft, setDraft] = useState<Draft>(initialDraft);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [message, setMessage] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [activeConnection, setActiveConnection] = useState(1);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusPending = useRef(false);
  const photoUrls = useRef<string[]>([]);
  useEffect(() => () => { photoUrls.current.forEach(url => URL.revokeObjectURL(url)); }, []);
  useEffect(() => {
    if (focusPending.current) { heading.current?.focus(); focusPending.current = false; }
  }, [panel]);
  function changePanel(next: Panel) { focusPending.current = true; setPanel(next); }
  function writeDay() {
    const previous = readDraft();
    if (previous) { setDraft(previous); setMessage('Your saved text draft is ready. Reattach photos if you have reloaded this page.'); }
    else setMessage('');
    changePanel('write');
  }
  function update(field: keyof Omit<Draft, 'stops'>, value: string) { setDraft(previous => ({ ...previous, [field]: value })); }
  async function choosePhotos(files: FileList | null) {
    if (!files?.length) return;
    const selected = Array.from(files);
    if (selected.length > 5 || selected.some(file => !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024)) {
      setPhotoError('Choose up to 5 JPG, PNG or WebP photos, each under 5 MB.'); return;
    }
    const candidates = selected.map(file => ({ url: URL.createObjectURL(file), name: file.name, caption: '' }));
    try {
      await Promise.all(candidates.map(async photo => { const img = new window.Image(); img.src = photo.url; await img.decode(); }));
      photoUrls.current.forEach(url => URL.revokeObjectURL(url));
      photoUrls.current = candidates.map(photo => photo.url);
      setPhotos(candidates); setPhotoError('');
    } catch {
      candidates.forEach(photo => URL.revokeObjectURL(photo.url));
      setPhotoError('One of these photos could not be opened. Choose a different image.');
    }
  }
  function previewDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (photos.length === 0) { setPhotoError('Add at least one photograph to preview your day.'); document.getElementById('day-photos')?.focus(); return; }
    const cleaned = Object.fromEntries(Object.entries(draft).map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value.map(s => s.trim())])) as Draft;
    if (Object.values(cleaned).some(value => typeof value === 'string' ? !value : value.some(s => !s))) { setMessage('Please complete each field with your own experience.'); return; }
    setDraft(cleaned);
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(cleaned)); setMessage('Text draft saved on this browser. Photos remain in this open page only. Nothing has been sent or published.'); }
    catch { setMessage('Preview ready, but this browser could not save your text. Download it before leaving. Nothing has been published.'); }
    changePanel('draft');
  }
  function downloadDraft() {
    const text = `${draft.title}\nBy ${draft.name} · ${draft.city} · ${draft.date}\n\nINSPIRED BY\n${draft.inspiration}\n${draft.spark}\n\nMY DAY\n${draft.hours} hours · KRW ${draft.cost} per person\n${draft.stops.map((stop, i) => `${i + 1}. ${stop}`).join('\n')}\n\nWHAT I DISCOVERED\n${draft.discovery}\n\nFOR THE NEXT TRAVELER\n${draft.tip}\n\nPHOTO CAPTIONS\n${photos.map(photo => `${photo.name}: ${photo.caption}`).join('\n')}\n\nPersonal draft. Not published or independently verified. Photo files are not included.\n`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'my-korea-day.txt'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const connection = screenConnections[activeConnection];
  const photoCredit = [
    { id: '155519606', author: 'Basile Morin', license: 'CC BY-SA 4.0' },
    { id: '143476471', author: 'Bgag', license: 'CC0' },
    { id: '121452672', author: 'MaRail', license: 'CC BY-SA 4.0' },
  ][activeConnection];
  const connectionPhoto = activeConnection === 0 ? 'bukchon-hanok-village' : activeConnection === 1 ? 'gwangjang-market' : 'sewoon-sangga';
  return <div hidden={hidden}>
    <section className={styles.community} aria-label="Traveler days">
      {panel !== 'browse' && <button className={styles.back} onClick={() => { setMessage(''); changePanel('browse'); }}>← Back to traveler days</button>}
      <div className={styles.sectionHeading}>
        <div><p className={styles.kicker}>{panel === 'write' || panel === 'draft' ? 'YOUR STORY, AFTER THE SCREEN' : 'TRAVELER DAYS · 다녀온 하루'}</p><h2 ref={heading} tabIndex={-1}>{panel === 'write' ? 'What brought you to Korea?' : panel === 'draft' ? 'Your day, in one place.' : panel === 'example' ? 'Inside this Seoul day.' : <>Came for the story.<br />Stayed for the real Korea.</>}</h2></div>
        {panel === 'browse' && <div className={styles.invite}><p>A show, a song, a meal you couldn’t forget.<br />Keep the day it led you to.</p><button className={styles.primary} onClick={writeDay}>Tell your Korea day <span aria-hidden="true">↗</span></button></div>}
      </div>
      <p className={styles.previewNote}>Community preview · Explore an editorial example or make your own private draft. Public posting and rewards are not live.</p>
      {panel === 'browse' && <div className={styles.browseGrid}>
        <article className={styles.storyCard}>
          <button className={styles.photoButton} onClick={() => changePanel('example')} aria-label="Read the screen-to-Seoul example"><Image unoptimized src="/photos/editorial/gwangjang-market.jpg" alt="Food stalls and shared counters at Gwangjang Market" width={900} height={600} /><span>STREET FOOD → GWANGJANG <b aria-hidden="true">Open day ↗</b></span></button>
          <div className={styles.cardCopy}><p className={styles.kicker}>K-SPOT EDITORIAL EXAMPLE · NOT A TRAVELER REVIEW</p><h3>Hanok lanes.<br />A seat at the market.</h3><p className={styles.inspirations}>True Beauty · Street Food · Vincenzo</p><p>Three screen connections, one Seoul day — with room to notice the life around the locations.</p><dl className={styles.miniFacts}><div><dt>PLANNED TIME</dt><dd>09:00–17:00</dd></div><div><dt>DAY BUDGET</dt><dd>₩22,000–45,000</dd></div><div><dt>GETTING AROUND</dt><dd>Walk + subway</dd></div></dl><button className={styles.primary} onClick={() => changePanel('example')}>See the day & its screen connections <span aria-hidden="true">↗</span></button></div>
        </article>
        <aside className={styles.sideNote}><span className={styles.marginLabel}>BEYOND THE FRAME / 01</span><figure><Image unoptimized src="/photos/editorial/bukchon-hanok-village.jpg" alt="Tiled hanok rooftops and public lanes in Bukchon" width={600} height={420} /><figcaption>북촌 / Bukchon · neighborhood photograph</figcaption></figure><h3>The place is only<br />the beginning.</h3><p>What did the screen make you curious about? What did being there teach you? Those two moments belong in the same record.</p><p className={styles.small}>This example uses the current Old Seoul edition. Times and costs are editorial estimates, not someone’s reported visit.</p><PhotoCredits /></aside>
      </div>}
      {panel === 'example' && <div className={styles.exampleGrid}>
        <div><figure className={styles.examplePhoto}><Image unoptimized src={`/photos/editorial/${connectionPhoto}.jpg`} alt={`${connection.place} — a location photograph, not a frame from ${connection.title}`} width={900} height={600} /><figcaption>{connection.title} → {connection.place} · location photograph, not a scene still</figcaption></figure><p className={styles.singleCredit}><a href={`https://commons.wikimedia.org/w/index.php?curid=${photoCredit.id}`} target="_blank" rel="noreferrer">{connection.place} · {photoCredit.author} · {photoCredit.license} ↗</a>{photoCredit.license === 'CC BY-SA 4.0' && <> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">License</a></>} · Display crop</p></div>
        <div className={styles.exampleCopy}><p className={styles.kicker}>EDITORIAL EXAMPLE · SEOUL</p><h3>{connection.title}<br />at {connection.place}.</h3><p className={styles.lead}>Start with a title you know. Find its real connection, then make space for Korean everyday life.</p>
          <div className={styles.connectionTabs} role="group" aria-label="Choose a screen connection">{screenConnections.map((item, i) => <button key={item.title} aria-pressed={activeConnection === i} onClick={() => setActiveConnection(i)}>{item.title}</button>)}</div>
          <div className={styles.connection} aria-live="polite"><span className={styles.kicker}>{connection.label} · {connection.place}</span><p>{connection.connection}</p><a href={connection.source} target="_blank" rel="noreferrer">Read the official screen connection ↗</a><h4>Look beyond the scene</h4><p>{connection.culture}</p></div>
          <div className={styles.actions}><button className={styles.primary} onClick={() => onRoute(connection.stop)}>See {connection.place} in the day <span aria-hidden="true">↗</span></button><button className={styles.secondary} aria-pressed={saved} onClick={onSave}>{saved ? '♥ Seoul day saved' : '♡ Save this Seoul day'}</button></div>
          <p className={styles.small}>This is a full-day Seoul route. Deoksugung is an editor’s pairing, not a claimed location from these three titles. Operating details retain the edition’s 09 Sep 2026 check date.</p>
          <div className={styles.editionBridge}><strong>Want the full day ready to follow?</strong><p>Old Seoul on Screen · 10-page English PDF · {edition.product.price}. Address cards, transfer notes and alternatives.</p><button className={styles.textButton} onClick={onEdition}>See the actual Trip Edition sample ↗</button></div>
          <button className={styles.textButton} onClick={writeDay}>Already been? Tell your Korea day ↗</button>
        </div>
      </div>}
      {panel === 'write' && <form className={styles.form} onSubmit={previewDraft}>
        <div className={styles.formIntro}><strong>A short record, not a long essay.</strong><p>All fields below help the next traveler understand your day. A title, artist, food show or other Korean cultural inspiration can be your starting point.</p></div>
        <fieldset><legend><span>01</span> The spark</legend><div className={styles.twoColumns}><label>Your display name<input required maxLength={60} autoComplete="nickname" value={draft.name} onChange={e => update('name', e.target.value)} /></label><label>A title for your day<input required maxLength={90} placeholder="A short title in your own words" value={draft.title} onChange={e => update('title', e.target.value)} /></label></div><label>Which show, artist or Korean culture inspired you?<input required maxLength={120} placeholder="e.g. Vincenzo, Street Food, a favorite artist…" value={draft.inspiration} onChange={e => update('inspiration', e.target.value)} /></label><label>What made you want to go?<textarea required maxLength={240} rows={2} placeholder="A scene, a feeling, a dish — one or two sentences." value={draft.spark} onChange={e => update('spark', e.target.value)} /></label></fieldset>
        <fieldset><legend><span>02</span> The day you actually had</legend><div className={styles.twoColumns}><label>City or region<input required maxLength={60} value={draft.city} onChange={e => update('city', e.target.value)} /></label><label>Visit date<input required type="date" max={new Date().toLocaleDateString('en-CA')} value={draft.date} onChange={e => update('date', e.target.value)} /></label><label>Actual time · hours<input required type="number" min="0.5" max="24" step="0.5" value={draft.hours} onChange={e => update('hours', e.target.value)} /></label><label>Spent per person · KRW<input required type="number" min="0" max="10000000" step="1" aria-describedby="cost-help" value={draft.cost} onChange={e => update('cost', e.target.value)} /><small id="cost-help">Include food, local travel and entry; exclude hotels.</small></label></div><div className={styles.stopInputs}>{draft.stops.map((stop, i) => <label key={i}>Stop {i + 1} · in the order you visited<input required maxLength={100} value={stop} onChange={e => setDraft(previous => ({ ...previous, stops: previous.stops.map((value, index) => index === i ? e.target.value : value) }))} /></label>)}</div></fieldset>
        <fieldset><legend><span>03</span> What the screen didn’t show</legend><label>Something you discovered about Korea<textarea required maxLength={400} rows={3} placeholder="A conversation, a meal, a custom or a detail you noticed." value={draft.discovery} onChange={e => update('discovery', e.target.value)} /></label><label>One thing the next traveler should know<textarea required maxLength={300} rows={2} placeholder="What would you do differently? Useful cautions are welcome." value={draft.tip} onChange={e => update('tip', e.target.value)} /></label></fieldset>
        <fieldset><legend><span>04</span> Your own photographs</legend><label htmlFor="day-photos">Choose 1–5 photos from your day<input id="day-photos" type="file" accept="image/jpeg,image/png,image/webp" multiple aria-describedby="photo-help photo-error" onChange={e => { void choosePhotos(e.target.files); e.target.value = ''; }} /></label><p id="photo-help" className={styles.small}>JPG, PNG or WebP · up to 5 MB each. Use your own photos and describe the place shown. Photos stay in this open page and need reattaching after a reload.</p><p id="photo-error" role="alert" className={styles.error}>{photoError}</p><div className={styles.photoInputs}>{photos.map((photo, index) => <div key={photo.url}><Image unoptimized src={photo.url} alt={photo.caption || `Selected photograph ${index + 1}`} width={400} height={300} /><label>Photo {index + 1} · place and detail<input required maxLength={180} value={photo.caption} onChange={e => setPhotos(previous => previous.map((value, i) => i === index ? { ...value, caption: e.target.value } : value))} /></label></div>)}</div></fieldset>
        <div className={styles.formEnd}><p>Your account of a visit is kept separate from an independently confirmed filming location. No rewards or publication are promised in this preview.</p><button className={styles.primary} type="submit">Preview & save my draft <span aria-hidden="true">↗</span></button></div>
      </form>}
      {panel === 'draft' && <article className={styles.draft}>
        <div className={styles.draftHeading}><p className={styles.kicker}>PRIVATE DRAFT · TRAVELER ACCOUNT · NOT VERIFIED</p><h3>{draft.title}</h3><p>By {draft.name} · {draft.city} · {draft.date}</p><div className={styles.inspirationNote}><span>INSPIRED BY {draft.inspiration}</span><p>{draft.spark}</p></div></div>
        <div className={styles.draftPhotos}>{photos.map(photo => <figure key={photo.url}><Image unoptimized src={photo.url} alt={photo.caption} width={800} height={600} /><figcaption>{photo.caption}</figcaption></figure>)}</div>
        <div className={styles.draftBody}><div><dl className={styles.miniFacts}><div><dt>ACTUAL TIME</dt><dd>{draft.hours} hours</dd></div><div><dt>SPENT / PERSON</dt><dd>₩{Number(draft.cost).toLocaleString('en-US')}</dd></div></dl><ol className={styles.draftStops}>{draft.stops.map((stop, i) => <li key={i}><span>0{i + 1}</span>{stop}</li>)}</ol></div><div><h4>What I discovered</h4><p>{draft.discovery}</p><h4>For the next traveler</h4><p>{draft.tip}</p></div></div>
        <div className={styles.actions}><button className={styles.secondary} onClick={() => changePanel('write')}>Edit my draft</button><button className={styles.primary} onClick={downloadDraft}>Download my text draft <span aria-hidden="true">↓</span></button></div><p className={styles.small}>The download contains your text and photo captions; keep your original photo files separately.</p><Link className={styles.textButton} href="/en/shows">Explore more screen-inspired trips ↗</Link>
      </article>}
      <p role="status" className={styles.status}>{message}</p>
    </section>
  </div>;
}

function PhotoCredits() {
  return <p className={styles.credits}>Area photographs, not traveler submissions: <a href="https://commons.wikimedia.org/w/index.php?curid=143476471" target="_blank" rel="noreferrer">Gwangjang · Bgag · CC0 ↗</a><a href="https://commons.wikimedia.org/w/index.php?curid=155519606" target="_blank" rel="noreferrer">Bukchon · Basile Morin · CC BY-SA 4.0 ↗</a></p>;
}
