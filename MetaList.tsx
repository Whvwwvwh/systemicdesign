export default function MetaList({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="meta">
      {rows.map(([k, v]) => (
        <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}
