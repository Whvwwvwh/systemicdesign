import Link from 'next/link';
import Footer from '@/components/Footer';
import HomeFramework from '@/components/HomeFramework';
import Contours from '@/components/Contours';
import { STAGES, TERRAIN, CAS, GAMES } from '@/lib/data';

export default function Home() {
  const frags = [
    ['iso_explore', 6, 8, 30, -8], ['iso_connections', 40, 4, 34, 6], ['iso_leadership', 18, 40, 30, 14], ['iso_catalyse', 56, 36, 28, -12], ['iso_continuing', 66, 64, 22, 4],
  ] as const;
  return (
    <>
      <section className="split" aria-label="Introduction">
        <div className="split__chaos">
          {frags.map(([f, l, t, w, r]) => <img key={f} className="frag" src={`/maquettes/01-terrain/${f}.webp`} alt="" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, transform: `rotate(${r}deg)` }} />)}
          <span className="split__disc" style={{ left: '44%', top: '30%', width: 120, height: 120 }} aria-hidden="true" />
          <div className="split__title">
            <p className="mono" style={{ marginBottom: 18 }}>Un projet, des morceaux épars</p>
            <h1 className="h1" style={{ maxWidth: '10ch' }}>Le design, à l'échelle du système.</h1>
          </div>
        </div>
        <div className="split__bar" aria-hidden="true" />
        <div className="split__order">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <p className="mono" style={{ lineHeight: 1.7 }}>Design Council<br />Avril 2021</p>
            <p className="mono" style={{ textAlign: 'right', lineHeight: 1.7 }}>Les mêmes morceaux,<br /><span style={{ color: 'var(--signal-text)' }}>reliés.</span></p>
          </div>
          <img src={`${TERRAIN.dir}/${TERRAIN.image}`} alt={TERRAIN.alt} style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'contain' }} />
          <div>
            <p className="lead" style={{ marginBottom: 22 }}>Le <b style={{ fontWeight: 500 }}>Systemic Design Framework</b> garde le moteur du Double Diamond et l'ouvre au système entier : 4 phases qui bouclent, 4 activités souvent invisibles, 6 principes, 4 rôles.</p>
            <div className="row" style={{ ['--gap' as string]: '12px' }}>
              <a className="btn btn--ink" href="#framework">Le framework en 30 secondes ↓</a>
              <Link className="btn" href="/jouer">Jouer pour comprendre</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="framework" className="band rule-bottom" style={{ position: 'relative' }} aria-label="Le framework en 30 secondes">
        <Contours />
        <div className="wrap"><HomeFramework /></div>
      </section>

      <section aria-label="L'histoire, de 2004 à 2021" className="rule-bottom">
        {STAGES.map((s, i) => (
          <div key={s.n} className={`step${i === STAGES.length - 1 ? ' night' : ''}`}>
            <div className="step__text">
              <div>
                <p className="num" style={{ fontSize: 64 }}>{s.n}</p>
                <p className="mono" style={{ marginTop: 18, color: i === STAGES.length - 1 ? 'var(--accent-block)' : undefined }}>{s.year} · {s.label}</p>
                <h2 style={{ fontSize: 40, lineHeight: 1.04, margin: '18px 0 14px' }}>{s.title}</h2>
                <p className={i === STAGES.length - 1 ? 'muted' : ''}>{s.text}</p>
              </div>
              <div className="mono foot-line"><span>{i < 2 ? 'Ordre' : 'Système'}</span><span className="line" /><span className="n">/{s.n}</span></div>
            </div>
            <div className="step__img" style={{ background: 'var(--paper)' }}><img src={`/maquettes/02-du-double-diamond/${s.img}`} alt={s.alt} loading="lazy" /></div>
          </div>
        ))}
      </section>

      <section className="band night" aria-label="Jouer pour comprendre">
        <div className="wrap">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
            <div style={{ maxWidth: 560 }}><p className="mono" style={{ color: 'var(--accent-block)', marginBottom: 14 }}>06 · Jouer pour comprendre</p><h2 className="h2">On retient mieux ce qu'on a touché.</h2></div>
            <Link className="btn btn--accent" href="/jouer">Voir les 9 jeux</Link>
          </div>
          <div className="grid-auto">
            {GAMES.filter((g) => g.ready).map((g) => (
              <Link key={g.slug} className="card-night" href={`/jouer/${g.slug}`}><span className="mono" style={{ color: 'var(--night-accent)' }}>{g.kind}</span><span style={{ fontSize: 22 }}>{g.title}</span><span className="small muted">{g.does}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band rule-bottom" aria-label="Cas réels">
        <div className="wrap row" style={{ alignItems: 'center', ['--gap' as string]: '48px' }}>
          <div style={{ flex: '1 1 340px', position: 'relative', minHeight: 360 }} aria-hidden="true">
            <span style={{ position: 'absolute', left: 30, top: 10, width: 320, height: 320, borderRadius: 999, border: '1px solid var(--signal)' }} />
            <span style={{ position: 'absolute', left: 0, top: 180, width: 120, height: 120, borderRadius: 999, background: 'var(--signal)' }} />
            <img src="/maquettes/06-zoom/view_ville.webp" alt="" style={{ position: 'absolute', left: 60, top: 40, width: 280, aspectRatio: '1', objectFit: 'cover', borderRadius: 999, filter: 'grayscale(1)' }} />
          </div>
          <div style={{ flex: '1 1 480px' }}>
            <p className="mono" style={{ marginBottom: 12 }}>07 · Ce que ça donne pour de vrai</p>
            <h2 className="h2" style={{ marginBottom: 20 }}>6 récits du rapport, racontés en planches.</h2>
            <ul className="grid-auto" style={{ listStyle: 'none', margin: 0, padding: 0, ['--min' as string]: '220px', ['--gap' as string]: '0px', borderTop: '1px solid var(--ink)' }}>
              {CAS.map((c) => <li key={c} style={{ padding: '12px 0', borderBottom: '1px solid var(--rule)', fontSize: 15 }}>{c}</li>)}
            </ul>
            <Link className="btn" href="/ressources/cas" style={{ marginTop: 20 }}>Lire les cas réels</Link>
          </div>
        </div>
      </section>
      <Footer n="07" />
    </>
  );
}
