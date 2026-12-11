'use client';
import { useState } from 'react';
const D = [['clair', 'Clair', 'La bonne pratique existe. On la suit.'], ['complique', 'Compliqué', 'Des experts analysent et trouvent la réponse.'], ['complexe', 'Complexe', "On sonde, on observe, on répond : cause et effet ne se lisent qu'après coup."], ['chaotique', 'Chaotique', "On agit d'abord pour stabiliser, on comprend ensuite."]];
const S: [string, string][] = [
  ['Changer une ampoule grillée', 'clair'], ['Réparer un moteur en panne', 'complique'], ["Réduire l'obésité dans une ville", 'complexe'],
  ['Un incendie se déclare dans le bâtiment', 'chaotique'], ['Calculer une paie', 'clair'], ['Concevoir un pont', 'complique'],
  ['Faire baisser les émissions d’un quartier', 'complexe'], ['Une panne générale du réseau électrique', 'chaotique'],
];
export default function Cynefin() {
  const [ans, setAns] = useState<Record<number, string>>({});
  const [show, setShow] = useState(false);
  return (
    <div className="stack" style={{ ['--gap' as string]: '32px' }}>
      <div className="grid-auto" style={{ ['--min' as string]: '240px', ['--gap' as string]: '0px', border: '1px solid var(--ink)' }}>
        {D.map(([id, t, d]) => (
          <div key={id} style={{ padding: 22, borderRight: '1px solid var(--rule)', background: id === 'complexe' ? 'var(--night)' : undefined, color: id === 'complexe' ? 'var(--on-night)' : undefined }}>
            <p className="mono" style={{ marginBottom: 8, color: id === 'complexe' ? 'var(--accent-block)' : undefined }}>{t}</p><p className="small">{d}</p>
          </div>
        ))}
      </div>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '2px solid var(--ink)' }}>
        {S.map(([s, ok], i) => (
          <li key={s} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--rule)' }}>
            <span>{s}</span>
            <span className="tabs" role="radiogroup" aria-label={s}>
              {D.map(([id, t]) => (
                <button key={id} role="radio" aria-checked={ans[i] === id} aria-selected={ans[i] === id} onClick={() => setAns({ ...ans, [i]: id })}
                  style={{ borderColor: show ? (id === ok ? 'var(--enabling)' : ans[i] === id ? 'var(--signal-text)' : undefined) : undefined }}>{t}</button>
              ))}
            </span>
          </li>
        ))}
      </ol>
      <div className="row" style={{ alignItems: 'center' }}>
        <button className="btn btn--ink" onClick={() => setShow(true)}>Voir les réponses</button>
        {show && <p aria-live="polite">{S.filter(([, ok], i) => ans[i] === ok).length} bonnes réponses sur {S.length}. Le Systemic Design Framework vise surtout les situations complexes.</p>}
      </div>
      <p className="mono muted">Classement proposé par le site à titre pédagogique, d'après le cadre Cynefin</p>
    </div>
  );
}
