import Link from 'next/link';

export default function StoryBox({ kicker = 'À vous de jouer', text, question, href, label }: { kicker?: string; text: string; question: string; href: string; label: string }) {
  return (
    <div className="story">
      <div className="story__body">
        <span className="mono story__kicker">{kicker}</span>
        <p className="small">{text}</p>
        <p style={{ marginTop: 12, fontWeight: 500 }}>{question}</p>
      </div>
      <Link href={href} className="btn-square" aria-label={label}>→</Link>
    </div>
  );
}
