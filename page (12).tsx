import type { Metadata } from 'next';
import PlancheHeader from '@/components/PlancheHeader';
import Explorer from '@/components/Explorer';
import StoryBox from '@/components/StoryBox';
import MetaList from '@/components/MetaList';
import Footer from '@/components/Footer';
import { SYSTEME } from '@/lib/data';
export const metadata: Metadata = { title: "Un système, c'est quoi ?" };
export default function Page() {
  return (<>
    <PlancheHeader n="01" note={<>Avant de le<br />changer, <span style={{ color: 'var(--signal-text)' }}>le voir.</span></>} title="Un système, c'est quoi ?" lead="Des éléments reliés entre eux, organisés autour d'une finalité. Survolez chaque partie de la maquette." />
    <section className="wrap" style={{ paddingBottom: 56 }}><Explorer m={SYSTEME} /></section>
    <section className="band night"><div className="wrap row" style={{ ['--gap' as string]: '48px' }}>
      <h2 className="h2" style={{ flex: '1 1 320px' }}>Lire la boucle verte.</h2>
      <div style={{ flex: '2 1 560px' }} className="stack">
        <p>Les trois liens verts vont tous dans le même sens, comme l'indiquent leurs flèches : le premier nœud agit sur le deuxième, qui agit sur le troisième, qui revient sur le premier. Le cercle fléché au sol résume ce mouvement.</p>
        <p className="muted">Une boucle de régulation ramène le système vers un équilibre, comme un thermostat. Une boucle de renforcement l'emballe, comme une rumeur qui enfle. Changer un élément isolé ne suffit pas tant que la boucle tourne.</p>
      </div>
    </div></section>
    <section className="wrap band row" style={{ alignItems: 'flex-end', ['--gap' as string]: '48px' }}>
      <StoryBox text="Posez une intervention sur ce réseau et suivez ses effets en chaîne." question="Quel effet n'aviez-vous pas prévu ?" href="/jouer/domino" label="Jouer à l'effet domino" />
      <MetaList rows={[['Source', 'Donella Meadows, Thinking in Systems (2008)'], ['Maquette', 'Blender, trait et couleurs du site']]} />
    </section>
    <Footer n="01" />
  </>);
}
