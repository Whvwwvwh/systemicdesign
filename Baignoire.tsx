'use client';
import { useState } from 'react';

const W = [0, -8, 6, -10, 4, -6, 8, -4, 0, -5];
const WN = ['calme', 'sécheresse', 'pluie', 'forte chaleur', 'averse', 'vent sec', 'orage', 'soleil', 'calme', 'canicule'];
type Log = { n: string; text: string; hit: boolean; mark: string };
const fresh = () => ({ level: 50, inflow: 50, outflow: 40, auto: false, goal: 70, turn: 0, log: [] as Log[], hits: 0, usedAuto: false, usedGoal: false });
const clamp = (v: number) => Math.max(0, Math.min(100, Math.round(v)));

export default function Baignoire() {
  const [s, set] = useState(fresh);
  const over = s.turn >= 10;
  const autoIn = clamp(s.outflow + (s.goal - s.level) * 1.2);
  const inflow = s.auto ? autoIn : s.inflow;
  const play = () => {
    if (over) return;
    const lvl = clamp(s.level + (inflow - s.outflow) * 0.4 + W[s.turn]);
    const hit = Math.abs(lvl - s.goal) <= 5;
    const text = `${s.auto ? 'Flotteur actif, entrée' : 'Entrée'} ${inflow} %, sortie ${s.outflow} %, ${WN[s.turn]}. Niveau ${lvl}.`;
    set({ ...s, level: lvl, turn: s.turn + 1, hits: s.hits + (hit ? 1 : 0), log: [...s.log, { n: String(s.turn + 1).padStart(2, '0'), text, hit, mark: hit ? "sur l'objectif" : lvl > s.goal ? 'trop haut' : 'trop bas' }] });
  };
  let title = 'Ce que le jeu montre', lesson = "Le niveau d'eau est le stock : il dépend de ce qui entre et de ce qui sort. Jouez quelques tours avec les robinets seuls.";
  if (s.turn >= 3 && !s.usedAuto && !s.usedGoal) { title = "Beaucoup d'effort, peu de contrôle"; lesson = "Tourner un robinet à chaque tour, c'est agir sur un paramètre : le levier le plus faible. Essayez le flotteur."; }
  if (s.usedAuto) { title = 'La boucle fait le travail'; lesson = "Le flotteur ajuste l'entrée tout seul : une boucle de régulation agit plus fort que vos mains sur le robinet."; }
  if (s.usedGoal) { title = "Changer l'objectif change tout"; lesson = "Viser moins d'eau modifie le comportement de tout le système. Dans le classement de Meadows, l'objectif d'un système est un levier bien plus puissant que ses paramètres."; }

  return (
    <>
      <div className="console">
        <div className="console__bar">
          <span className="console__ico" aria-hidden="true">◎</span>
          <span style={{ fontSize: 18, fontWeight: 500 }}>Réservoir</span>
          <span className="console__sep" aria-hidden="true" />
          <span style={{ color: 'var(--night-accent)' }} aria-live="polite">{over ? 'Partie terminée' : `Tour ${s.turn + 1} sur 10`}</span>
          <span className="mono" style={{ marginLeft: 'auto', color: 'var(--on-night-muted)' }}>Météo : {over ? '-' : WN[s.turn]}</span>
          <button onClick={() => set(fresh())} aria-label="Recommencer" style={{ width: 44, height: 44, border: 0, borderRadius: 999, background: 'transparent', color: 'var(--on-night)', fontSize: 20, cursor: 'pointer' }}>↺</button>
        </div>
        <div className="row" style={{ marginTop: 20 }}>
          <div style={{ flex: '999 1 520px', display: 'flex', gap: 16 }}>
            <div style={{ flex: '1 1 auto', background: 'var(--paper)', borderRadius: 16, position: 'relative', aspectRatio: '4 / 3' }}>
              <img src="/maquettes/05-baignoire/view_mid.webp" alt="Le réservoir : robinet d'entrée, vanne de sortie, anneau d'objectif rouge, flotteur." style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div role="meter" aria-label="Niveau d'eau" aria-valuemin={0} aria-valuemax={100} aria-valuenow={s.level} style={{ flex: '0 0 72px', position: 'relative', border: '1px solid rgba(238,235,228,.4)', borderRadius: 12, overflow: 'hidden', background: 'var(--night-2)' }}>
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${s.level}%`, background: '#4F86C6', transition: 'height .4s' }} />
              <div style={{ position: 'absolute', left: -2, right: -2, bottom: `${s.goal}%`, height: 3, background: 'var(--accent-block)' }} />
              <span className="num" style={{ position: 'absolute', left: 0, right: 0, top: 8, textAlign: 'center', fontSize: 15 }}>{s.level}</span>
            </div>
          </div>
          <div style={{ flex: '1 1 300px', display: 'grid', gap: 18, alignContent: 'start' }}>
            <label style={{ display: 'grid', gap: 4 }}><span style={{ display: 'flex', justifyContent: 'space-between' }}>Robinet d'entrée <span className="num">{s.auto ? `${autoIn} % (auto)` : `${s.inflow} %`}</span></span>
              <input type="range" min={0} max={100} value={inflow} disabled={s.auto} onChange={(e) => set({ ...s, inflow: Number(e.target.value) })} style={{ accentColor: 'var(--accent-block)', height: 44 }} /></label>
            <label style={{ display: 'grid', gap: 4 }}><span style={{ display: 'flex', justifyContent: 'space-between' }}>Vanne de sortie <span className="num">{s.outflow} %</span></span>
              <input type="range" min={0} max={100} value={s.outflow} onChange={(e) => set({ ...s, outflow: Number(e.target.value) })} style={{ accentColor: 'var(--accent-block)', height: 44 }} /></label>
            <label style={{ display: 'flex', gap: 12, alignItems: 'center', minHeight: 44, border: '1px solid rgba(238,235,228,.3)', borderRadius: 12, padding: '8px 14px' }}>
              <input type="checkbox" checked={s.auto} onChange={() => set({ ...s, auto: !s.auto, usedAuto: s.usedAuto || !s.auto })} style={{ width: 20, height: 20, accentColor: '#4FA57E' }} /> Activer le flotteur : la boucle de régulation</label>
            <fieldset style={{ border: '1px solid rgba(238,235,228,.3)', borderRadius: 12, padding: '10px 14px', margin: 0 }}>
              <legend style={{ padding: '0 6px' }}>Objectif du système</legend>
              {[70, 40].map((g) => (
                <label key={g} style={{ display: 'flex', gap: 10, alignItems: 'center', minHeight: 40 }}>
                  <input type="radio" name="goal" checked={s.goal === g} onChange={() => set({ ...s, goal: g, usedGoal: s.usedGoal || g === 40 })} style={{ accentColor: 'var(--accent-block)' }} />
                  {g === 70 ? 'Garder 70 %' : "Viser 40 % : moins d'eau consommée"}
                </label>
              ))}
            </fieldset>
            <button className="btn btn--accent" onClick={play} disabled={over}>{over ? 'Partie terminée' : 'Jouer le tour'}</button>
          </div>
        </div>
      </div>
      <div className="row" style={{ marginTop: 40, ['--gap' as string]: '40px' }}>
        <div style={{ flex: '2 1 520px' }}>
          <h2 className="h3" style={{ fontWeight: 400, fontSize: 32, marginBottom: 14 }}>Journal des tours</h2>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '2px solid var(--ink)' }}>
            {s.log.map((l) => (
              <li key={l.n} style={{ display: 'grid', gridTemplateColumns: '52px 1fr auto', gap: 14, alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--rule)', fontSize: 15 }}>
                <span className="num" style={{ fontSize: 20 }}>{l.n}</span><span>{l.text}</span>
                <span className="num" style={{ color: l.hit ? 'var(--enabling)' : 'var(--signal-text)', fontSize: 14 }}>{l.mark}</span>
              </li>
            ))}
          </ol>
          {!s.log.length && <p className="mono muted" style={{ marginTop: 10 }}>Aucun tour joué pour l'instant</p>}
        </div>
        <aside className="panel" style={{ position: 'static' }} aria-live="polite">
          <p className="num" style={{ fontSize: 56 }}>{s.hits}<span className="muted" style={{ fontSize: 22 }}> / 10</span></p>
          <p className="mono muted" style={{ margin: '8px 0 16px' }}>Tours sur l'objectif</p>
          <h3 className="h3" style={{ marginBottom: 8 }}>{title}</h3>
          <p className="small">{lesson}</p>
          <p className="mono panel__src">Stock et flux, boucles : d'après Donella Meadows</p>
        </aside>
      </div>
    </>
  );
}
