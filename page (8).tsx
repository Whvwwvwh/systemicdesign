import type { Metadata } from 'next';
import PlancheHeader from '@/components/PlancheHeader';
import Footer from '@/components/Footer';
import { CAS } from '@/lib/data';
export const metadata: Metadata = { title: 'Cas réels' };
export default function Page() {
  return (<>
    <PlancheHeader n="10" note={<>Ce que ça donne<br /><span style={{ color: 'var(--signal-text)' }}>pour de vrai.</span></>} title="Cas réels" lead="Le rapport du Design Council illustre le framework avec six récits. Chacun deviendra une planche : le contexte, les phases traversées, les activités qui ont compté." />
    <section className="wrap" style={{ paddingBottom: 72 }}>
      <div className="cols4">{CAS.map((c, i) => <div key={c}><p className="num" style={{ fontSize: 36 }}>{String(i + 1).padStart(2, '0')}</p><h2 className="h3" style={{ margin: '12px 0 6px' }}>{c}</h2><p className="mono muted">Planche en préparation</p></div>)}</div>
      <p className="mono muted" style={{ marginTop: 16 }}>Source : Beyond Net Zero, Design Council, 2021</p>
    </section>
    <Footer n="10" />
  </>);
}
