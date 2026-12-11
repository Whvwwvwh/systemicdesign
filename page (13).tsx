import type { Metadata } from 'next';
import Link from 'next/link';
import PlancheHeader from '@/components/PlancheHeader';
import Footer from '@/components/Footer';
import { LEVIERS } from '@/lib/data';
export const metadata: Metadata = { title: 'Les leviers' };
export default function Page() {
  return (<>
    <PlancheHeader n="03" note={<>Du plus faible<br />au plus <span style={{ color: 'var(--signal-text)' }}>fort.</span></>} title="Les leviers" lead="Donella Meadows a classé 12 endroits où intervenir dans un système. Plus on descend la liste, plus le changement est profond, et plus il est difficile." />
    <section className="wrap" style={{ paddingBottom: 56 }}>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '2px solid var(--ink)' }}>
        {LEVIERS.map(([n, t], i) => (
          <li key={n} style={{ display: 'grid', gridTemplateColumns: '72px 1fr auto', gap: 16, alignItems: 'center', padding: '14px 0', borderBottom: '1px solid var(--rule)' }}>
            <span className="num" style={{ fontSize: 28 }}>{n}</span><span style={{ fontSize: 18 }}>{t}</span>
            <span aria-hidden="true" style={{ width: `${40 + i * 14}px`, height: 8, background: i > 8 ? 'var(--signal)' : 'var(--ink)', borderRadius: 999 }} />
          </li>
        ))}
      </ol>
      <p className="mono muted" style={{ marginTop: 12 }}>D'après Donella Meadows, « Leverage Points: Places to Intervene in a System » (1999)</p>
    </section>
    <section className="band night"><div className="wrap row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 className="h2" style={{ maxWidth: '20ch' }}>Sentez la différence entre un paramètre et un objectif.</h2>
      <Link className="btn btn--accent" href="/jouer/baignoire">Jouer à la baignoire</Link>
    </div></section>
    <Footer n="03" />
  </>);
}
