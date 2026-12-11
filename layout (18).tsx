import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';

export const metadata: Metadata = {
  title: { default: 'système. Le Systemic Design Framework, expliqué', template: '%s · système.' },
  description: 'Comprendre le Systemic Design Framework du Design Council en maquettes 3D, en schémas simples et en jeux, et le comparer aux autres frameworks de design.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <a href="#contenu" className="skip">Aller au contenu</a>
        <Nav />
        <main id="contenu">{children}</main>
      </body>
    </html>
  );
}
