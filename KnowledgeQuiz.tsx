'use client';
import { useState } from 'react';
import { KNOWLEDGE_QUIZ as Q } from '@/lib/data';

export default function KnowledgeQuiz() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [good, setGood] = useState(0);
  const done = i >= Q.length;
  if (done) return (
    <div className="quiz night" style={{ color: 'var(--on-night)' }}>
      <p className="num" style={{ fontSize: 56 }}>{good}<span style={{ fontSize: 22, color: 'var(--on-night-muted)' }}> / {Q.length}</span></p>
      <p style={{ margin: '12px 0 20px' }}>{good === Q.length ? 'Sans faute.' : 'Relisez les fiches du framework, puis retentez.'}</p>
      <button className="btn" onClick={() => { setI(0); setPick(null); setGood(0); }}>Recommencer</button>
    </div>
  );
  const q = Q[i];
  return (
    <div className="quiz night" style={{ color: 'var(--on-night)' }}>
      <p className="mono" style={{ color: 'var(--night-accent)' }}>Question {i + 1} sur {Q.length}</p>
      <h3 style={{ margin: '14px 0 22px', fontSize: 28, lineHeight: 1.2 }}>{q.q}</h3>
      <div className="stack" style={{ ['--gap' as string]: '10px' }}>
        {q.a.map((a, k) => (
          <button key={a} className="quiz__answer" disabled={pick !== null} onClick={() => { setPick(k); if (k === q.ok) setGood(good + 1); }}
            style={{ borderColor: pick !== null && k === q.ok ? '#4FA57E' : pick === k ? 'var(--accent-block)' : undefined }}>{a}</button>
        ))}
      </div>
      {pick !== null && (
        <div style={{ marginTop: 18 }} aria-live="polite">
          <p>{pick === q.ok ? 'Exact.' : 'Pas tout à fait.'} <span className="mono" style={{ color: 'var(--on-night-muted)' }}>Source : {q.src}</span></p>
          <button className="btn btn--accent" style={{ marginTop: 14 }} onClick={() => { setI(i + 1); setPick(null); }}>Question suivante</button>
        </div>
      )}
    </div>
  );
}
