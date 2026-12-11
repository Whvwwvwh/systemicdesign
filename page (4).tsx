import type { Metadata } from 'next';
import PlancheHeader from '@/components/PlancheHeader';
import Footer from '@/components/Footer';
export const metadata: Metadata = { title: 'Le toolkit' };
const T = [['A · Orientation', 'var(--enabling)', 'Future Vision', 'Poser une vision du futur à atteindre.'], ['1 · Explorer', 'var(--explore)', 'Different Perspectives', 'Faire entrer des points de vue absents, dont les voix marginalisées.'], ['1 · Explorer', 'var(--explore)', 'Stakeholder Ecosystem', 'Cartographier les acteurs humains et non humains.'], ['4 · Catalyser', 'var(--signal-text)', 'Unintended Consequences', "Anticiper les effets imprévus d'une intervention."]];
export default function Page() {
  return (<>
    <PlancheHeader n="06" note={<>Passer à<br /><span style={{ color: 'var(--signal-text)' }}>l'action.</span></>} title="Le toolkit" lead="Le Design Council a publié 11 outils pour appliquer le framework, avec des vidéos (Characteristics of Changemakers, Designing for Legacy)." />
    <section className="wrap" style={{ paddingBottom: 72 }}>
      <div className="grid-auto" style={{ ['--min' as string]: '250px', ['--gap' as string]: '16px' }}>
        {T.map(([p, c, n, d]) => <article key={n} className="raised stack" style={{ padding: 20, ['--gap' as string]: '8px' }}><span className="mono" style={{ color: c }}>{p}</span><h2 className="h3" style={{ fontSize: 20 }}>{n}</h2><p className="small muted">{d}</p></article>)}
        <div style={{ border: '1px dashed var(--rule-strong)', padding: 20, display: 'grid', placeItems: 'center', textAlign: 'center', minHeight: 140 }}><span className="mono muted">+ 7 outils<br />à ajouter depuis le toolkit</span></div>
      </div>
      <p className="mono muted" style={{ marginTop: 14 }}>Phase de chaque outil : à confirmer sur le PDF du toolkit · Design Council, CC BY 4.0</p>
    </section>
    <Footer n="06" />
  </>);
}
