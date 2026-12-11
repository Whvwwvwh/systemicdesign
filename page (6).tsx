import type { Metadata } from 'next';
import PlancheHeader from '@/components/PlancheHeader';
import Explorer from '@/components/Explorer';
import StoryBox from '@/components/StoryBox';
import Footer from '@/components/Footer';
import { ROLES } from '@/lib/data';
export const metadata: Metadata = { title: 'Les 4 rôles' };
export default function Page() {
  return (<>
    <PlancheHeader n="05" note={<>Une pose<br />par <span style={{ color: 'var(--signal-text)' }}>rôle.</span></>} title="Les 4 rôles" lead="Penseur système, leader et conteur, designer et fabricant, connecteur et rassembleur. Le rapport les appelle aussi les quatre caractéristiques d'une équipe." />
    <section className="wrap" style={{ paddingBottom: 48 }}><Explorer m={ROLES} /></section>
    <section className="wrap" style={{ paddingBottom: 72 }}><StoryBox text="8 questions sur votre façon de travailler." question="Quel rôle tenez-vous le plus souvent ?" href="/jouer/quel-role" label="Faire le test des rôles" /></section>
    <Footer n="05" />
  </>);
}
