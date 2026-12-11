import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PlancheHeader from '@/components/PlancheHeader';
import Footer from '@/components/Footer';
import MiseEnPlace from '@/components/MiseEnPlace';
import { FRAMEWORKS, FICHES } from '@/lib/data';

export function generateStaticParams() { return Object.keys(FICHES).map((slug) => ({ slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const f = FRAMEWORKS.find((x) => x.slug === params.slug); return { title: f ? f.name : 'Fiche' };
}
export default function Page({ params }: { params: { slug: string } }) {
  const f = FRAMEWORKS.find((x) => x.slug === params.slug), fiche = FICHES[params.slug];
  if (!f || !fiche) notFound();
  const blocks: [string, string, string][] = [['01', 'Origine', fiche.origine], ['02', 'Étapes', f.steps], ['03', 'Forces', fiche.forces], ['04', 'Limites', fiche.limites], ['05', 'Face au système', fiche.face]];
  return (<>
    <PlancheHeader n="08" note={<>Fiche<br /><span style={{ color: 'var(--signal-text)' }}>{f.shape}.</span></>} eyebrow={f.origin} title={f.name} />
    <section className="wrap" style={{ paddingBottom: 56 }}>
      <div className="foot-line mono" style={{ marginBottom: 16 }}><span>Projet</span><span className="line" /><em>Système</em></div>
      <div className="cols4">{blocks.map(([n, t, d]) => <div key={n} style={{ position: 'relative' }}><p className="num" style={{ fontSize: 40 }}>{n}</p><p className="mono" style={{ margin: '10px 0 6px' }}>{t}</p><p className="small">{d}</p>{n === '05' && <span aria-hidden="true" style={{ position: 'absolute', right: 0, top: 24, width: 18, height: 18, background: 'var(--signal)' }} />}</div>)}</div>
    </section>
    <section className="wrap" style={{ paddingBottom: 72 }}>
      <h2 className="h2" style={{ marginBottom: 24 }}>Le mettre en place</h2>
      <MiseEnPlace initial={f.slug} />
      <Link className="btn" href="/comparer" style={{ marginTop: 28 }}>← Retour au comparatif</Link>
    </section>
    <Footer n="08" />
  </>);
}
