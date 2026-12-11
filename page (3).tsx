import type { Metadata } from 'next';
import PlancheHeader from '@/components/PlancheHeader';
import Explorer from '@/components/Explorer';
import StoryBox from '@/components/StoryBox';
import MetaList from '@/components/MetaList';
import Footer from '@/components/Footer';
import { TERRAIN } from '@/lib/data';
export const metadata: Metadata = { title: "Le framework, vue d'ensemble" };
const WAYS = [['01', 'Diverger, converger', 'Ouvrir large, puis resserrer : le cœur hérité du Double Diamond.'], ['02', 'Zoomer, dézoomer', 'Passer du détail au système entier, et revenir.'], ['03', 'Disrupter et refaire', "Creuser jusqu'à la cause profonde : gouvernance, règles, croyances."], ['04', "Donner des moyens à l'invisible", 'Reconnaître et financer le travail qui tient le projet debout.']];
export default function Page() {
  return (<>
    <PlancheHeader n="01" note={<>Le framework<br />pièce par <span style={{ color: 'var(--signal-text)' }}>pièce.</span></>} title="Le terrain" lead="4 phases au centre, 4 activités qui les entourent. Survolez une pièce, cliquez pour l'isoler, passez au schéma simple ou à la 3D." />
    <section className="wrap" style={{ paddingBottom: 56 }}>
      <Explorer m={TERRAIN} schema initial="catalyse" groups={[['Les 4 phases', ['explore', 'reframe', 'create', 'catalyse']], ['Les 4 activités habilitantes', ['orientation', 'connections', 'leadership', 'continuing']], ['Le mouvement', ['route']]]} />
    </section>
    <section className="band night" aria-label="4 façons de travailler"><div className="wrap">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}><h2 className="h2" style={{ maxWidth: '18ch' }}>4 façons de travailler, tout du long.</h2><p className="mono" style={{ color: 'var(--accent-block)' }}>Rapport, p. 45</p></div>
      <div className="cols4">{WAYS.map(([n, t, d]) => <div key={n}><p className="num" style={{ fontSize: 36, marginBottom: 12 }}>{n}</p><h3 className="h3" style={{ fontSize: 20, marginBottom: 8 }}>{t}</h3><p className="small muted">{d}</p></div>)}</div>
    </div></section>
    <section className="wrap band row" style={{ alignItems: 'flex-end', ['--gap' as string]: '48px' }}>
      <StoryBox text="Éteignez une activité à la fois et regardez la maquette se dégrader." question="Laquelle tient tout le reste ?" href="/jouer/courant" label="Jouer à Coupez le courant" />
      <MetaList rows={[['Source', 'Beyond Net Zero, Design Council, 2021'], ['Pages', '42 à 53'], ['Licence', 'CC BY 4.0, schéma redessiné']]} />
    </section>
    <Footer n="01" />
  </>);
}
