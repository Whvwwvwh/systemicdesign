import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import QuizChoisir from '@/components/QuizChoisir';
import MiseEnPlace from '@/components/MiseEnPlace';
import { FRAMEWORKS, CRITERIA } from '@/lib/data';
export const metadata: Metadata = { title: 'Comparer et choisir' };
export default function Page() {
  return (<>
    <header className="row rule-bottom" style={{ ['--gap' as string]: '0px' }}>
      <div className="band" style={{ flex: '1 1 480px', paddingInline: 'var(--gutter)' }}>
        <p className="num" style={{ fontSize: 64 }}>08</p>
        <h1 className="display" style={{ margin: '28px 0 16px' }}>Comparer<br />et choisir<span className="dot-end">.</span></h1>
        <p className="lead" style={{ marginBottom: 24 }}>Six frameworks sur les mêmes critères, un quiz pour trouver celui qui convient à votre défi, et comment le mettre en place.</p>
        <div className="row mono" style={{ ['--gap' as string]: '10px' }}>
          <a className="tag" href="#matrice" style={{ textDecoration: 'none', padding: '10px 16px' }}>01 · La matrice</a>
          <a className="tag" href="#quiz" style={{ textDecoration: 'none', padding: '10px 16px' }}>02 · Le quiz</a>
          <a className="tag" href="#mise-en-place" style={{ textDecoration: 'none', padding: '10px 16px' }}>03 · Mise en place</a>
        </div>
      </div>
      <div style={{ flex: '1 1 560px', borderLeft: '2px solid var(--ink)', position: 'relative' }}>
        <img src="/maquettes/08-comparer/shapes.webp" alt="Six tuiles 3D, une forme par framework : deux losanges, cinq hexagones, un calendrier, une spirale, une grande carte, un anneau." style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'contain' }} />
        <p className="mono muted" style={{ position: 'absolute', left: 20, bottom: 14 }}>Formes redessinées, sans logo</p>
      </div>
    </header>
    <section id="matrice" className="wrap band">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}><h2 className="h2">01 · Les six, côte à côte</h2><p className="mono muted">Faits : sources citées · Forces et limites : analyse du site</p></div>
      <div className="table-wrap">
        <table style={{ minWidth: 1180 }}>
          <thead><tr><th className="mono muted" scope="col">Critère</th>
            {FRAMEWORKS.map((f) => <th key={f.slug} scope="col" className={f.slug === 'systemic-design-framework' ? 'col-sdf' : ''}><span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 999, background: f.color, marginRight: 6 }} />{f.slug === 'systemic-design-framework' ? f.name : <Link href={`/comparer/${f.slug}`}>{f.name}</Link>}</th>)}
          </tr></thead>
          <tbody>{CRITERIA.map(([label, key]) => (
            <tr key={key}><th scope="row" className="mono">{label}</th>{FRAMEWORKS.map((f) => <td key={f.slug} className={f.slug === 'systemic-design-framework' ? 'col-sdf' : ''}>{f[key] as string}</td>)}</tr>
          ))}</tbody>
        </table>
      </div>
    </section>
    <section id="quiz" className="band night"><div className="wrap"><QuizChoisir /></div></section>
    <section id="mise-en-place" className="wrap band">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}><h2 className="h2">03 · Le mettre en place</h2><p className="mono muted">Choisissez un framework</p></div>
      <MiseEnPlace />
      <p className="mono muted" style={{ marginTop: 20 }}>Étapes : synthèse du site à partir des sources citées. À faire relire par un·e praticien·ne.</p>
    </section>
    <Footer n="08" />
  </>);
}
