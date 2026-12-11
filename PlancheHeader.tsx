import Contours from './Contours';

export default function PlancheHeader({ n, note, title, lead, eyebrow }: { n: string; note: React.ReactNode; title: string; lead?: string; eyebrow?: string }) {
  return (
    <header className="wrap band planche" style={{ paddingBottom: 32 }}>
      <Contours />
      <span className="num planche__index" style={{ position: 'relative' }}>{n}</span>
      <span className="mono planche__note" style={{ position: 'relative' }}>{note}</span>
      {eyebrow && <p className="mono muted" style={{ gridColumn: '1 / -1', marginTop: 20, position: 'relative' }}>{eyebrow}</p>}
      <h1 className="display planche__title" style={{ position: 'relative' }}>{title}<span className="dot-end">.</span></h1>
      {lead && <p className="lead planche__lead" style={{ position: 'relative' }}>{lead}</p>}
    </header>
  );
}
