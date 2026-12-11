export default function Footer({ n }: { n?: string }) {
  return (
    <footer className="footer">
      <span>
        Framework et toolkit : Design Council, <i>Beyond Net Zero: A Systemic Design Approach</i> (2021), licence CC BY 4.0. Schémas redessinés, traductions du site.
      </span>
      <span>Ordre → <span style={{ color: 'var(--signal-text)' }}>Système</span>{n ? ` · /${n}` : ''}</span>
    </footer>
  );
}
