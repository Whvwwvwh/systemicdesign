'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import type { Maquette } from '@/lib/data';
import SchemaSimple from './SchemaSimple';

const Model3D = dynamic(() => import('./Model3D'), { ssr: false, loading: () => <p className="mono muted" style={{ padding: 16 }}>Chargement de la 3D…</p> });

type View = 'image' | 'schema' | '3d';

export default function Explorer({ m, schema = false, groups, initial }: { m: Maquette; schema?: boolean; groups?: [string, string[]][]; initial?: string }) {
  const [sel, setSel] = useState<string>(initial ?? m.order[0]);
  const [hov, setHov] = useState<string | null>(null);
  const [iso, setIso] = useState(false);
  const [view, setView] = useState<View>('image');
  const [tip, setTip] = useState<{ x: number; y: number } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const ctx = useRef<CanvasRenderingContext2D | null>(null);
  const size = useRef({ w: 800, h: 600 });

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const x = c.getContext('2d', { willReadFrequently: true }); if (!x) return;
      x.drawImage(img, 0, 0); ctx.current = x; size.current = { w: img.width, h: img.height };
    };
    img.src = `${m.dir}/idx.png`;
    m.order.forEach((id) => { const h = new Image(); h.src = `${m.dir}/hl_${id}.webp`; });
  }, [m]);

  const hit = useCallback((cx: number, cy: number): string | null => {
    const el = stage.current, x = ctx.current; if (!el || !x) return null;
    const r = el.getBoundingClientRect();
    // the render is drawn with object-fit: contain inside the 4:3 stage
    const { w, h } = size.current, scale = Math.min(r.width / w, r.height / h);
    const ox = (r.width - w * scale) / 2, oy = (r.height - h * scale) / 2;
    const px = Math.floor((cx - r.left - ox) / scale), py = Math.floor((cy - r.top - oy) / scale);
    if (px < 0 || py < 0 || px >= w || py >= h) return null;
    const v = Math.round(x.getImageData(px, py, 1, 1).data[0] / 20);
    return v > 0 ? m.order[v - 1] ?? null : null;
  }, [m]);

  const step = useCallback((d: number) => {
    setSel((s) => m.order[(m.order.indexOf(s) + d + m.order.length) % m.order.length]);
  }, [m]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.key === 'Escape') setIso(false);
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  const cur = m.els[sel];
  const lit = iso ? null : hov ?? null;
  const legend = useMemo(() => groups ?? [['', m.order]] as [string, string[]][], [groups, m]);

  return (
    <div className="stack" style={{ ['--gap' as string]: '24px' }}>
      <div className="explorer">
        <div className="explorer__stage">
          <div className="seg" role="tablist" aria-label="Vue" style={{ marginBottom: 14 }}>
            <button role="tab" aria-selected={view === 'image'} onClick={() => setView('image')}>Maquette</button>
            {schema && <button role="tab" aria-selected={view === 'schema'} onClick={() => setView('schema')}>Schéma simple</button>}
            {m.glb && <button role="tab" aria-selected={view === '3d'} onClick={() => setView('3d')}>3D</button>}
          </div>
          {view === 'image' && (
            <div ref={stage} className="stage"
              onPointerMove={(e) => { if (iso) return; const id = hit(e.clientX, e.clientY); setHov(id); const r = stage.current!.getBoundingClientRect(); setTip(id ? { x: e.clientX - r.left, y: e.clientY - r.top } : null); }}
              onPointerLeave={() => { setHov(null); setTip(null); }}
              onClick={(e) => { if (iso) return; const id = hit(e.clientX, e.clientY); if (id) { setSel(id); if (m.iso) setIso(true); } }}
              style={{ cursor: hov ? 'pointer' : 'crosshair' }}>
              {!iso && <img src={`${m.dir}/${m.image}`} alt={m.alt} />}
              {!iso && m.order.map((id) => <img key={id} src={`${m.dir}/hl_${id}.webp`} alt="" className={`hl${lit === id || (!lit && false) ? ' on' : ''}`} />)}
              {iso && <img src={`${m.dir}/iso_${sel}.webp`} alt={`Vue isolée : ${cur.fr}`} />}
              {iso && <button className="btn btn--ink stage__back" onClick={(e) => { e.stopPropagation(); setIso(false); }}>← Retour à la maquette</button>}
              {tip && hov && !iso && (
                <span className="tip" style={{ left: tip.x > 520 ? tip.x - 260 : tip.x, top: tip.y }}><i style={{ background: m.els[hov].color }} />{m.els[hov].k} · {m.els[hov].fr}</span>
              )}
              <span className="mono stage__hint">Survol · clic pour isoler · Échap · flèches ← →</span>
            </div>
          )}
          {view === 'schema' && <div className="stage" style={{ cursor: 'default' }}><SchemaSimple /></div>}
          {view === '3d' && m.glb && <div className="stage" style={{ cursor: 'grab' }}><Model3D src={m.glb} m={m} selected={sel} onSelect={setSel} /></div>}
        </div>
        <aside className="panel" aria-live="polite">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="pin" style={{ background: cur.color, color: cur.ink }}>{cur.k}</span>
            <span className="mono muted">{cur.kind}</span>
          </div>
          <h2>{cur.fr}</h2>
          {cur.en && <p className="muted small" style={{ marginBottom: 14 }}>{cur.en}</p>}
          <p style={{ marginBottom: 14 }}>{cur.text}</p>
          {cur.bullets && <ul>{cur.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          <p className="mono panel__src">{cur.src}</p>
          <div className="panel__actions">
            <button className="btn" onClick={() => step(-1)}>← Précédent</button>
            {m.iso && view === 'image' && <button className="btn btn--ink" onClick={() => setIso(!iso)}>{iso ? 'Revenir à la maquette' : 'Isoler cette pièce'}</button>}
            <button className="btn" onClick={() => step(1)}>Suivant →</button>
          </div>
        </aside>
      </div>
      <div className="grid-auto" style={{ ['--min' as string]: '300px', ['--gap' as string]: '32px' }}>
        {legend.map(([title, ids]) => (
          <div key={title || 'all'}>
            {title && <h3 className="mono" style={{ marginBottom: 8 }}>{title}</h3>}
            <div className="legend" style={{ gridTemplateColumns: '1fr' }}>
              {ids.map((id) => {
                const e = m.els[id];
                return (
                  <button key={id} aria-pressed={sel === id} onClick={() => { setSel(id); setIso(false); }}
                    onMouseEnter={() => setHov(id)} onMouseLeave={() => setHov(null)} onFocus={() => setHov(id)} onBlur={() => setHov(null)}>
                    <span className="pin" style={{ background: e.color, color: e.ink }}>{e.k}</span>
                    <span>{e.fr}{e.en && <small>{e.en}</small>}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
