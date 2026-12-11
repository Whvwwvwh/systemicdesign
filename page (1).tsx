import type { Metadata } from 'next';
import Link from 'next/link';
import PlancheHeader from '@/components/PlancheHeader';
import Footer from '@/components/Footer';
import { TERRAIN } from '@/lib/data';
export const metadata: Metadata = { title: 'Les activités habilitantes' };
export default function Page() {
  return (<>
    <PlancheHeader n="03" note={<>Le travail<br /><span style={{ color: 'var(--signal-text)' }}>invisible.</span></>} title="Les activités" lead="Quatre activités entourent les phases. Elles sont rarement reconnues ou financées, et pourtant elles comptent pour changer un système." />
    <section className="wrap" style={{ paddingBottom: 56 }}>
      <div className="grid-auto">
        {(['orientation', 'connections', 'leadership', 'continuing'] as const).map((id) => {
          const e = TERRAIN.els[id];
          return (<article key={id} className="raised" style={{ padding: 24 }}>
            <img src={`${TERRAIN.dir}/iso_${id}.webp`} alt="" style={{ width: '100%', aspectRatio: '5 / 4', objectFit: 'contain', background: 'var(--paper)', marginBottom: 16 }} loading="lazy" />
            <p className="mono" style={{ color: 'var(--enabling)' }}>{e.k} · {e.en}</p><h2 className="h3" style={{ fontSize: 24, margin: '8px 0' }}>{e.fr}</h2><p className="small">{e.text}</p>
          </article>);
        })}
      </div>
      <p className="mono muted" style={{ marginTop: 14 }}>Source : rapport, p. 46</p>
    </section>
    <section className="band night"><div className="wrap row" style={{ justifyContent: 'space-between', alignItems: 'center' }}><h2 className="h2" style={{ maxWidth: '20ch' }}>Et si on en retirait une ?</h2><Link className="btn btn--accent" href="/jouer/courant">Coupez le courant</Link></div></section>
    <Footer n="03" />
  </>);
}
