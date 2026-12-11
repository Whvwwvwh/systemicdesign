import Link from 'next/link';
import type { Metadata } from 'next';
import PlancheHeader from '@/components/PlancheHeader';
import Footer from '@/components/Footer';
export const metadata: Metadata = { title: 'Comprendre' };
const C = [
  ['01', "Un système, c'est quoi ?", 'Des éléments, des liens, une finalité, et des boucles qui reviennent sur leur cause.', '/comprendre/systeme'],
  ['02', 'Simple ou complexe ?', "Tous les problèmes ne se règlent pas de la même façon. Où commence le complexe ?", '/comprendre/complexite'],
  ['03', 'Les leviers', 'Où agir dans un système pour que ça change vraiment : les 12 points de levier de Meadows.', '/comprendre/leviers'],
];
export default function Page() {
  return (<>
    <PlancheHeader n="00" note={<>Avant le<br />framework.</>} title="Comprendre" lead="Trois notions pour lire le Systemic Design Framework sans se perdre. Chacune avec une manipulation." />
    <section className="wrap" style={{ paddingBottom: 72 }}>
      <div className="cols4">{C.map(([n, t, d, h]) => (
        <Link key={h} href={h} style={{ textDecoration: 'none' }}><p className="num" style={{ fontSize: 40, marginBottom: 14 }}>{n}</p><h2 className="h3" style={{ fontSize: 26, marginBottom: 10 }}>{t}</h2><p className="small muted">{d}</p><p className="mono" style={{ marginTop: 14 }}>Ouvrir →</p></Link>))}
      </div>
    </section>
    <Footer n="00" />
  </>);
}
