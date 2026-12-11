import type { Metadata } from 'next';
import Link from 'next/link';
import PlancheHeader from '@/components/PlancheHeader';
import Footer from '@/components/Footer';
import { GLOSSAIRE } from '@/lib/data';
export const metadata: Metadata = { title: 'Ressources' };
const SOURCES: [string, string][] = [
  ['Design Council, Beyond Net Zero: A Systemic Design Approach (2021)', 'https://www.designcouncil.org.uk/our-resources/systemic-design-framework/'],
  ['Design Council, The Double Diamond', 'https://www.designcouncil.org.uk/our-resources/the-double-diamond/'],
  ['Systemic Design Toolkit (Namahn, shiftN)', 'https://www.systemicdesigntoolkit.org/'],
  ['Systems Oriented Design (AHO)', 'https://systemsorienteddesign.net/'],
  ['Donella Meadows Project, Leverage Points', 'https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/'],
];
export default function Page() {
  return (<>
    <PlancheHeader n="09" note={<>Pour aller<br /><span style={{ color: 'var(--signal-text)' }}>plus loin.</span></>} title="Ressources" lead="Le glossaire du site et les sources de chaque page." />
    <section className="wrap" style={{ paddingBottom: 48 }}>
      <h2 className="h2" style={{ marginBottom: 20 }}>Glossaire</h2>
      <dl className="grid-auto" style={{ ['--min' as string]: '320px', margin: 0 }}>
        {GLOSSAIRE.map(([fr, en, d]) => <div key={fr} style={{ borderTop: '1px solid var(--ink)', paddingTop: 14 }}><dt className="h3">{fr} <span className="muted small">{en}</span></dt><dd className="small" style={{ margin: '6px 0 0' }}>{d}</dd></div>)}
      </dl>
    </section>
    <section className="wrap" style={{ paddingBottom: 72 }}>
      <h2 className="h2" style={{ marginBottom: 20 }}>Sources</h2>
      <ul style={{ margin: 0, padding: 0, listStyle: 'none', borderTop: '2px solid var(--ink)' }}>
        {SOURCES.map(([t, u]) => <li key={u} style={{ padding: '12px 0', borderBottom: '1px solid var(--rule)' }}><a href={u} rel="noopener">{t}</a></li>)}
      </ul>
      <p className="small muted" style={{ marginTop: 16, maxWidth: '68ch' }}>Les schémas du Design Council sont publiés sous licence CC BY 4.0 : ils sont redessinés ici, avec attribution. Les traductions françaises sont celles du site.</p>
      <Link className="btn" href="/ressources/cas" style={{ marginTop: 20 }}>Les cas réels →</Link>
    </section>
    <Footer n="09" />
  </>);
}
