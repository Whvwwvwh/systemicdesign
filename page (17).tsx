import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { GAMES } from '@/lib/data';
export const metadata: Metadata = { title: 'Jouer pour comprendre' };
export default function Page() {
  return (<>
    <header className="wrap band row rule-bottom" style={{ alignItems: 'flex-end', ['--gap' as string]: '32px 64px' }}>
      <div style={{ flex: '1 1 520px' }}><p className="mono muted" style={{ marginBottom: 18 }}>Une idée, une manipulation, puis le texte</p><h1 className="display">Jouer pour<br />comprendre<span className="dot-end">.</span></h1></div>
      <p className="lead" style={{ flex: '1 1 380px' }}>Chaque jeu montre une seule idée du framework, en quelques minutes, puis renvoie au texte et aux sources. Aucun ne prétend résoudre un système.</p>
    </header>
    <section className="wrap band">
      <div className="grid-auto" style={{ ['--min' as string]: '300px', ['--gap' as string]: '0px', borderTop: '2px solid var(--ink)', borderLeft: '1px solid var(--rule)' }}>
        {GAMES.map((g) => (
          <Link key={g.slug} href={`/jouer/${g.slug}`} style={{ textDecoration: 'none', padding: 22, borderRight: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)', display: 'flex', flexDirection: 'column', gap: 10, background: g.ready ? 'var(--paper-raised)' : undefined }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="num" style={{ fontSize: 40 }}>{g.n}</span><span className="mono tag">{g.ready ? g.kind : 'Bientôt'}</span></div>
            <h2 className="h3" style={{ marginTop: 6 }}>{g.title}</h2><p className="small">{g.does}</p>
            <p className="small muted"><b style={{ fontWeight: 500, color: 'var(--ink)' }}>On comprend :</b> {g.learn}</p>
            <p className="mono muted" style={{ marginTop: 'auto', paddingTop: 10, borderTop: '1px dotted var(--rule-strong)' }}>{g.link}</p>
          </Link>
        ))}
      </div>
    </section>
    <Footer />
  </>);
}
