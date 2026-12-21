'use client';
import Image from 'next/image';
import { screenConnections } from './screen-connections';
import s from './TravelDesk.module.css';

const stories = [
  { photo: 'bukchon-hanok-village', title: 'Walk into the Seoul you fell for.', why: 'Start in True Beauty’s hanok streets. Stay for a market lunch and Vincenzo’s real Geumga Plaza.', caption: 'BUKCHON · HANOK STREETS', credit: 'Basile Morin · CC BY-SA 4.0', id: '155519606', focus: '50% 45%' },
  { photo: 'gwangjang-market', title: 'Pull up a seat in the story.', why: 'Make Street Food’s Gwangjang Market the heart of your day. Explore old Seoul before and after lunch.', caption: 'GWANGJANG · A MARKET TABLE', credit: 'Bgag · CC0', id: '143476471', focus: '50% 50%' },
  { photo: 'sewoon-sangga', title: 'Find Geumga Plaza. Meet real Seoul.', why: 'Find Vincenzo’s real Geumga Plaza. Stay for the working arcade, a Korean market lunch and the city beyond the drama.', caption: 'SEWOON · GEUMGA PLAZA', credit: 'MaRail · CC BY-SA 4.0', id: '121452672', focus: '50% 42%' },
];

export default function DayIntroduction({ selected, onStory, saved, onSave, onRoute, onEdition }: { selected: number; onStory: (index: number) => void; saved: boolean; onSave: () => void; onRoute: (index: number) => void; onEdition: () => void }) {
  const story = stories[selected];
  const connection = screenConnections[selected];
  return <section className={s.dayReview} aria-label="Your recommended day">
    <div className={s.storyChoices} role="group" aria-label="Which screen story brought you here?">
      <span>LOVED THE SHOW?</span>{screenConnections.map((item, i) => <button key={item.title} aria-pressed={selected === i} onClick={() => onStory(i)}>{item.title}<small>{item.place}</small></button>)}
    </div>
    <div className={s.desk}>
      <div className={s.visual}><div className={s.photoStage}><figure className={s.polaroid}>
        <Image unoptimized src={`/photos/editorial/${story.photo}.jpg`} alt={`${connection.place}, the real Seoul setting connected to ${connection.title}`} width={900} height={640} priority style={{ objectPosition: story.focus }} />
        <figcaption><span>{story.caption}</span><span>SEOUL / 서울</span></figcaption>
      </figure></div><p className={s.credit}><a href={`https://commons.wikimedia.org/w/index.php?curid=${story.id}`} target="_blank" rel="noreferrer">{story.credit} ↗</a><span>Area photo, not a scene still.</span></p></div>
      <div className={s.decision}>
        <div className={s.titleRow}><span className={s.tag}>OLD SEOUL ON SCREEN</span><span className={s.location}>ONE DAY / 4 STOPS</span></div>
        <div className={s.storySummary} aria-live="polite"><h2>{story.title}</h2><p className={s.deck}>{story.why}</p></div>
        <dl className={s.facts}><div><dt>TIME</dt><dd>09:00–17:00</dd></div><div><dt>GETTING AROUND</dt><dd>5 km walk + subway</dd></div><div><dt>DAY BUDGET / PERSON</dt><dd>₩22,000–45,000</dd></div><div><dt>BEST DAYS</dt><dd>Tuesday–Saturday</dd></div></dl>
        <div className={s.ctaRow}><button className={s.primary} onClick={() => onRoute(0)}>See my 4-stop day <span aria-hidden="true">↓</span></button><button className={s.save} onClick={onSave} aria-pressed={saved} aria-label={saved ? 'Remove saved day' : 'Save this day'}>{saved ? '♥ Saved' : '♡ Save'}</button></div>
        <p className={s.dayFit}>Slopes and stairs · walk-in stops · no reservations needed.</p>
        <button className={s.productLink} onClick={onEdition}><span>Want transfers and backup plans ready?<strong>See inside Trip Edition · $4.90</strong></span><span aria-hidden="true">↗</span></button>
        <div className={s.evidence}><a href={connection.source} target="_blank" rel="noreferrer">{connection.label} · official source ↗</a><button onClick={() => onRoute(connection.stop)}>Why this place?</button></div>
        <p className={s.checked}>One route, three screen connections. The four stops stay the same. Budget includes food, transport and entry; shopping is extra.</p>
      </div>
    </div>
  </section>;
}
