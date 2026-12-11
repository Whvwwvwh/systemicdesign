'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SubNav({ items, label }: { items: [string, string][]; label: string }) {
  const path = usePathname();
  return (
    <nav className="subnav mono" aria-label={label}>
      {items.map(([t, href]) => (
        <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{t}</Link>
      ))}
    </nav>
  );
}
