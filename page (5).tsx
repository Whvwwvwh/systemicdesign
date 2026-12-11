import type { Metadata } from 'next';
import PlancheHeader from '@/components/PlancheHeader';
import Explorer from '@/components/Explorer';
import Footer from '@/components/Footer';
import { PRINCIPES } from '@/lib/data';
export const metadata: Metadata = { title: 'Les 6 principes et les 4 rôles' };
export default function Page() {
  return (<>
    <PlancheHeader n="04" note={<>Ce qui guide,<br />qui le <span style={{ color: 'var(--signal-text)' }}>porte.</span></>} title="L'équipe et ses principes" lead="La boussole de l'équipe en vue éclatée : 4 rôles au centre, 6 principes sur l'anneau rouge." />
    <section className="wrap" style={{ paddingBottom: 72 }}>
      <Explorer m={PRINCIPES} initial="p_people" groups={[['Les 6 principes, sur l’anneau', PRINCIPES.order.slice(0, 6)], ['Les 4 rôles, au centre', PRINCIPES.order.slice(6)]]} />
      <p className="small muted" style={{ marginTop: 24, maxWidth: '68ch' }}>Une personne peut tenir plusieurs rôles ; un projet peut aussi avoir besoin d'un expert sur un seul. L'équipe doit aussi faire entrer des personnes et des points de vue de l'intérieur et de l'extérieur du système (p. 44).</p>
    </section>
    <Footer n="04" />
  </>);
}
