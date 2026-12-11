'use client';
import { useState } from 'react';
import { FRAMEWORKS, MISE_EN_PLACE } from '@/lib/data';

export default function MiseEnPlace({ initial = 'systemic-design-framework' }: { initial?: string }) {
  const [tab, setTab] = useState(initial);
  const p = MISE_EN_PLACE[tab];
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Frameworks" style={{ marginBottom: 28 }}>
        {FRAMEWORKS.map((f) => <button key={f.slug} role="tab" aria-selected={tab === f.slug} onClick={() => setTab(f.slug)}>{f.name}</button>)}
      </div>
      <div className="row">
        <div className="steps-list" style={{ flex: '2 1 520px', borderTop: '2px solid var(--ink)' }}>
          {p.steps.map(([n, t, d]) => (
            <div key={t}><span className="num" style={{ fontSize: 30 }}>{n}</span><div><h3 className="h3" style={{ fontSize: 20, marginBottom: 6 }}>{t}</h3><p className="small muted">{d}</p></div></div>
          ))}
        </div>
        <aside className="raised" style={{ flex: '1 1 300px', maxWidth: 420, padding: 24, alignSelf: 'flex-start' }}>
          <p className="mono" style={{ marginBottom: 10 }}>Il vous faut</p><p className="small" style={{ marginBottom: 18 }}>{p.need}</p>
          <p className="mono" style={{ marginBottom: 10 }}>Ressource</p><p className="small" style={{ marginBottom: 18 }}>{p.res}</p>
          <p className="mono panel__src">{p.src}</p>
        </aside>
      </div>
    </>
  );
}
