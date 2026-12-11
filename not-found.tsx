import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="wrap band">
      <p className="num" style={{ fontSize: 64 }}>404</p>
      <h1 className="h1" style={{ margin: '24px 0 16px' }}>Cette page n'est pas sur la carte<span className="dot-end">.</span></h1>
      <Link className="btn btn--ink" href="/">Retour à l'accueil</Link>
    </section>
  );
}
