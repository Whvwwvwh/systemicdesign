import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Baignoire from '@/components/Baignoire';
import ZoomGame from '@/components/ZoomGame';
import KnowledgeQuiz from '@/components/KnowledgeQuiz';
import { GAMES } from '@/lib/data';

export function generateStaticParams() { return GAMES.map((g) => ({ slug: g.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = GAMES.find((x) => x.slug === params.slug); return { title: g ? g.title : 'Jeu' };
}
export default function Page({ params }: { params: { slug: string } }) {
  const g = GAMES.find((x) => x.slug === params.slug);
  if (!g) notFound();
  return (<>
    <header className="wrap band row" style={{ alignItems: 'flex-end', ['--gap' as string]: '24px 64px', paddingBottom: 32 }}>
      <div style={{ flex: '1 1 520px' }}><p className="mono muted" style={{ marginBottom: 14 }}>Jeu {g.n} · {g.kind}</p><h1 className="display">{g.title}<span className="dot-end">.</span></h1></div>
      <div style={{ flex: '1 1 380px' }} className="stack"><p className="lead">{g.does}</p><p className="small muted"><b style={{ fontWeight: 500, color: 'var(--ink)' }}>On comprend :</b> {g.learn}</p></div>
    </header>
    <section className="wrap" style={{ paddingBottom: 72 }}>
      {g.slug === 'baignoire' && <Baignoire />}
      {g.slug === 'zoom' && <ZoomGame />}
      {g.slug === 'quiz' && <KnowledgeQuiz />}
      {!g.ready && (
        <div className="console">
          <div className="console__bar"><span className="console__ico" aria-hidden="true">◎</span><span style={{ fontSize: 18 }}>{g.title}</span><span className="console__sep" /><span style={{ color: 'var(--night-accent)' }}>En préparation</span></div>
          <p style={{ margin: '20px 0 8px', maxWidth: '60ch' }}>Ce jeu est en cours de conception. Sa mécanique : {g.does.charAt(0).toLowerCase() + g.does.slice(1)}</p>
          <p className="mono" style={{ color: 'var(--on-night-muted)' }}>{g.link}</p>
        </div>
      )}
      <Link className="btn" href="/jouer" style={{ marginTop: 28 }}>← Tous les jeux</Link>
    </section>
    <Footer n={g.n} />
  </>);
}
