'use client';
import { useState } from 'react';

const V = [
  ['personne', 'La personne', 'Ce que vit une personne au quotidien : là où l’on voit le problème.'],
  ['quartier', 'Le quartier', 'Les voisins, les services, les lieux : les premières causes apparaissent.'],
  ['ville', 'La ville', 'Les règles, les réseaux, les organisations : le système qui produit le problème.'],
  ['planete', 'La planète', 'Le climat, les ressources, le vivant : la vision qui donne le cap.'],
];

export default function ZoomGame() {
  const [i, setI] = useState(0);
  return (
    <div className="console">
      <div className="console__bar"><span className="console__ico" aria-hidden="true">⊙</span><span style={{ fontSize: 18 }}>Zoom</span><span className="console__sep" /><span style={{ color: 'var(--night-accent)' }} aria-live="polite">{V[i][1]}</span></div>
      <div style={{ marginTop: 20, background: 'var(--paper)', borderRadius: 16, position: 'relative', aspectRatio: '4 / 3' }}>
        {V.map(([id, t], k) => <img key={id} src={`/maquettes/06-zoom/view_${id}.webp`} alt={`Échelle : ${t}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', opacity: k === i ? 1 : 0, transition: 'opacity .45s' }} />)}
      </div>
      <p style={{ margin: '18px 0' }}>{V[i][2]}</p>
      <div className="row" style={{ ['--gap' as string]: '10px', alignItems: 'center' }}>
        <button className="btn" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>Zoomer ←</button>
        <input type="range" min={0} max={3} value={i} onChange={(e) => setI(Number(e.target.value))} aria-label="Échelle" style={{ flex: 1, accentColor: 'var(--accent-block)', height: 44 }} />
        <button className="btn btn--accent" onClick={() => setI(Math.min(3, i + 1))} disabled={i === 3}>→ Dézoomer</button>
      </div>
    </div>
  );
}
