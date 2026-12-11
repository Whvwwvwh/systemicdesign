'use client';
import { useState } from 'react';
import Link from 'next/link';
import SchemaSimple from './SchemaSimple';
import { TERRAIN } from '@/lib/data';

export default function HomeFramework() {
  const [simple, setSimple] = useState(true);
  return (
    <>
      <div className="row" style={{ position: 'relative', ['--gap' as string]: '48px', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 360px', maxWidth: 460 }}>
          <p className="num" style={{ fontSize: 64 }}>01</p>
          <h2 className="h2" style={{ margin: '28px 0 16px', fontSize: 'clamp(34px, 4vw, 52px)' }}>Le framework en 30 secondes<span className="dot-end">.</span></h2>
          <p style={{ marginBottom: 24 }}>Lisez-le comme une carte. Au centre, le Double Diamond devenu deux pyramides qui se touchent : on creuse le problème, puis on agit. Autour, quatre activités qui tiennent le projet debout.</p>
          <div className="seg" role="tablist" aria-label="Vue">
            <button role="tab" aria-selected={simple} onClick={() => setSimple(true)}>Schéma simple</button>
            <button role="tab" aria-selected={!simple} onClick={() => setSimple(false)}>Maquette 3D</button>
          </div>
          <ol style={{ listStyle: 'none', margin: '28px 0 0', padding: 0, display: 'grid', gap: 14 }}>
            {[['A', 'var(--enabling)', "On s'oriente", 'une vision partagée avant de plonger.'], ['1·2', 'var(--explore)', 'On comprend', 'explorer le système, recadrer le problème.'], ['3·4', 'var(--signal-text)', 'On agit', 'créer des interventions, les catalyser.'], ['D', 'var(--enabling)', 'On continue', 'le projet ne s’arrête pas à la livraison.']].map(([k, c, t, d]) => (
              <li key={k} style={{ display: 'grid', gridTemplateColumns: '40px 1fr', gap: 12 }}><span className="num" style={{ fontSize: 18, color: c }}>{k}</span><span><b style={{ fontWeight: 500 }}>{t}</b> : {d}</span></li>
            ))}
          </ol>
          <p className="mono muted" style={{ marginTop: 14 }}>B et C tiennent le tout, du début à la fin</p>
        </div>
        <div style={{ flex: '2 1 560px' }}>
          {simple ? <SchemaSimple /> : <img src={`${TERRAIN.dir}/${TERRAIN.image}`} alt={TERRAIN.alt} style={{ width: '100%', aspectRatio: '760 / 640', objectFit: 'contain' }} />}
          <Link href="/framework" className="btn btn--ink" style={{ marginTop: 16 }}>Explorer chaque pièce →</Link>
        </div>
        <div className="accent-block" style={{ flex: '1 1 260px', maxWidth: 340, alignSelf: 'stretch' }}>
          <p className="mono" style={{ marginBottom: 20 }}>Ce qu'il contient</p>
          <dl>
            {[['4', 'phases non linéaires'], ['4', 'activités « invisibles »'], ['6', 'principes'], ['4', 'rôles partageables'], ['11', 'outils dans le toolkit']].map(([n, t]) => <div key={t} style={{ display: 'contents' }}><dt className="num">{n}</dt><dd>{t}</dd></div>)}
          </dl>
          <p className="mono" style={{ marginTop: 24, lineHeight: 1.6 }}>Rapport Beyond Net Zero, p. 42 à 53 · CC BY 4.0</p>
        </div>
      </div>
      <div className="cols4" style={{ marginTop: 56, position: 'relative' }}>
        {(['explore', 'reframe', 'create', 'catalyse'] as const).map((id) => {
          const e = TERRAIN.els[id];
          return (
            <div key={id}>
              <p className="mono" style={{ marginBottom: 8, color: id === 'explore' || id === 'reframe' ? 'var(--explore)' : 'var(--signal-text)' }}>{e.k} · {e.en}</p>
              <h3 className="h3" style={{ fontSize: 24, marginBottom: 10 }}>{e.fr}</h3>
              <p className="small">{e.text}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}
