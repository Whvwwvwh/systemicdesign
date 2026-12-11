'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV } from '@/lib/data';

export default function Nav() {
  const path = usePathname() || '/';
  const links = NAV.map(([label, href]) => (
    <li key={href}>
      <Link href={href} aria-current={path === href || path.startsWith(href + '/') ? 'page' : undefined}>{label}</Link>
    </li>
  ));
  return (
    <nav className="nav" aria-label="Principale">
      <Link href="/" className="nav__mark">système<span className="dot-end">.</span></Link>
      <span className="mono nav__tag">Le Systemic Design Framework, expliqué</span>
      <ul className="mono">{links}</ul>
      <details>
        <summary className="mono">Menu</summary>
        <ul className="mono">{links}</ul>
      </details>
    </nav>
  );
}
