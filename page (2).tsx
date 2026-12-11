import type { Metadata } from 'next';
import PlancheHeader from '@/components/PlancheHeader';
import Footer from '@/components/Footer';
import { TERRAIN } from '@/lib/data';
export const metadata: Metadata = { title: 'Les 4 phases' };
const DD: Record<string, string> = { explore: 'Discover', reframe: 'Define', create: 'Develop', catalyse: 'Deliver' };
export default function Page() {
  return (<>
    <PlancheHeader n="02" note={<>Mêmes losanges,<br />autres <span style={{ color: 'var(--signal-text)' }}>réflexes.</span></>} title="Les 4 phases" lead="Chaque phase du Systemic Design Framework a son équivalent dans le Double Diamond. Les nouveaux noms servent à changer de réflexe, et les phases bouclent au lieu de se suivre." />
    <section className="wrap" style={{ paddingBottom: 72 }}>
      {(['explore', 'reframe', 'create', 'catalyse'] as const).map((id) => {
        const e = TERRAIN.els[id];
        return (
          <article key={id} className="row" style={{ borderTop: '2px solid var(--ink)', padding: '28px 0', alignItems: 'flex-start' }}>
            <div style={{ flex: '0 0 220px' }}><span className="pin" style={{ background: e.color, color: e.ink, width: 56, height: 56, fontSize: 22 }}>{e.k}</span><p className="mono muted" style={{ marginTop: 14 }}>Double Diamond : {DD[id]}</p></div>
            <div style={{ flex: '1 1 420px' }}><h2 className="h2">{e.fr} <span className="muted" style={{ fontSize: '0.55em' }}>{e.en}</span></h2><p className="lead" style={{ marginTop: 12 }}>{e.text}</p></div>
            <img src={`${TERRAIN.dir}/iso_${id}.webp`} alt={`${e.fr}, la pièce isolée`} style={{ flex: '1 1 260px', maxWidth: 360, background: 'var(--paper)' }} loading="lazy" />
          </article>
        );
      })}
      <p className="mono muted">Source : rapport, p. 46 à 51 · Les phases du milieu bouclent le plus souvent d'avant en arrière (p. 47)</p>
    </section>
    <Footer n="02" />
  </>);
}
