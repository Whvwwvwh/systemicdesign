'use client';
import { useState } from 'react';
import { FRAMEWORKS, QUIZ } from '@/lib/data';

export default function QuizChoisir() {
  const [q, setQ] = useState(0);
  const [score, setScore] = useState([0, 0, 0, 0, 0, 0]);
  const done = q >= QUIZ.length;
  const max = Math.max(...score) || 1;
  const order = FRAMEWORKS.map((f, i) => ({ ...f, score: score[i] })).sort((a, b) => b.score - a.score);
  return (
    <div className="row" style={{ ['--gap' as string]: '48px' }}>
      <div style={{ flex: '1 1 340px', maxWidth: 440 }}>
        <p className="mono" style={{ color: 'var(--accent-block)', marginBottom: 14 }}>02 · Le quiz</p>
        <h2 className="h2" style={{ marginBottom: 16 }}>Quel framework pour mon défi ?</h2>
        <p className="muted" style={{ marginBottom: 20 }}>6 questions sur votre situation. Il n'y a pas de meilleur framework dans l'absolu : il y a celui qui va avec votre problème.</p>
        <div className="bar"><span style={{ width: `${Math.round(100 * Math.min(q, QUIZ.length) / QUIZ.length)}%`, background: 'var(--accent-block)' }} /></div>
        <p className="mono" style={{ marginTop: 10, color: 'var(--night-accent)' }} aria-live="polite">{done ? 'Terminé' : `Question ${q + 1} sur ${QUIZ.length}`}</p>
      </div>
      <div className="quiz" style={{ flex: '2 1 520px' }}>
        {!done ? (
          <>
            <p className="num" style={{ fontSize: 40, color: 'var(--accent-block)' }}>0{q + 1}</p>
            <h3 style={{ margin: '14px 0 22px', fontSize: 30, lineHeight: 1.15 }}>{QUIZ[q].t}</h3>
            <div className="stack" style={{ ['--gap' as string]: '10px' }}>
              {QUIZ[q].a.map(([label, pts]) => (
                <button key={label} className="quiz__answer" onClick={() => { setScore(score.map((v, i) => v + pts[i])); setQ(q + 1); }}>{label}</button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="mono" style={{ color: 'var(--night-accent)', marginBottom: 10 }}>Votre recommandation</p>
            <h3 style={{ fontSize: 44, lineHeight: 1.04, marginBottom: 12 }}>{order[0].name}</h3>
            <p style={{ marginBottom: 18 }}>{order[0].why}</p>
            <p className="small muted" style={{ marginBottom: 22 }}>En deuxième : <b style={{ color: 'var(--on-night)', fontWeight: 500 }}>{order[1].name}</b>. {order[1].why}</p>
            <div className="stack" style={{ ['--gap' as string]: '8px', marginBottom: 24 }}>
              {order.map((o) => (
                <div key={o.slug} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 220px) 1fr 40px', gap: 12, alignItems: 'center', fontSize: 14 }}>
                  <span>{o.name}</span><span className="bar"><span style={{ width: `${Math.round(100 * o.score / max)}%`, background: o.color }} /></span><span className="num" style={{ textAlign: 'right' }}>{o.score}</span>
                </div>
              ))}
            </div>
            <div className="row" style={{ ['--gap' as string]: '10px' }}>
              <button className="btn" onClick={() => { setQ(0); setScore([0, 0, 0, 0, 0, 0]); }}>Recommencer</button>
              <a className="btn btn--accent" href="#mise-en-place">Comment le mettre en place ↓</a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
