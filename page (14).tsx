import type { Metadata } from 'next';
import PlancheHeader from '@/components/PlancheHeader';
import Footer from '@/components/Footer';
import Cynefin from '@/components/Cynefin';
export const metadata: Metadata = { title: 'Simple ou complexe ?' };
export default function Page() {
  return (<>
    <PlancheHeader n="02" note={<>Tous les problèmes<br />ne se <span style={{ color: 'var(--signal-text)' }}>valent pas.</span></>} title="Simple ou complexe ?" lead="Le cadre Cynefin, proposé par Dave Snowden, distingue des situations claires, compliquées, complexes et chaotiques. Classez les situations, puis regardez la réponse." />
    <section className="wrap" style={{ paddingBottom: 72 }}><Cynefin /></section>
    <Footer n="02" />
  </>);
}
