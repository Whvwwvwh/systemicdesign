// Le schéma plat du framework : le cercle en 4 quartiers et les deux losanges qui se touchent au centre.
export default function SchemaSimple({ compact = false }: { compact?: boolean }) {
  return (
    <svg role="img" aria-label="Schéma simple du framework : A, orientation et cap, à gauche ; B, connexions et relations, en haut ; C, leadership et récit, en bas ; D, poursuivre le chemin, à droite. Au centre, deux losanges qui se touchent : 1 Explorer et 2 Recadrer, puis 3 Créer et 4 Catalyser, reliés par une boucle en huit." viewBox="0 0 760 640" style={{ width: '100%', height: 'auto', display: 'block' }}>
      <circle cx="380" cy="320" r="290" fill="#F6F4EF" stroke="#141414" strokeWidth="2" />
      <g stroke="#141414" strokeWidth="1"><line x1="175" y1="115" x2="585" y2="525" /><line x1="585" y1="115" x2="175" y2="525" /></g>
      <circle cx="380" cy="320" r="190" fill="#ECE9E3" stroke="#141414" strokeWidth="1" />
      <g fontFamily="Sono, monospace" fontSize={compact ? 22 : 13} letterSpacing="1" fill="#141414" textAnchor="middle">
        {compact ? (<><text x="128" y="328">A</text><text x="380" y="84">B</text><text x="380" y="578">C</text><text x="632" y="328">D</text></>) : (<>
          <text x="128" y="312">A · ORIENTATION</text><text x="128" y="332">ET CAP</text>
          <text x="380" y="80">B · CONNEXIONS ET RELATIONS</text>
          <text x="380" y="572">C · LEADERSHIP ET RÉCIT</text>
          <text x="632" y="312">D · POURSUIVRE</text><text x="632" y="332">LE CHEMIN</text></>)}
      </g>
      <path d="M260 320 L320 250 L320 390 Z" fill="#2F55D4" /><path d="M320 250 L380 320 L320 390 Z" fill="#6E9FDF" />
      <path d="M380 320 L440 250 L440 390 Z" fill="#F0AE35" /><path d="M440 250 L500 320 L440 390 Z" fill="#E5512C" />
      <path d="M320 224 C 268 224, 236 282, 240 320 C 244 364, 284 414, 330 404 C 362 396, 380 344, 380 320 C 380 296, 398 246, 430 236 C 482 222, 520 276, 520 320 C 520 366, 486 414, 440 414" fill="none" stroke="#141414" strokeWidth="1.5" strokeDasharray="5 6" />
      <path d="M446 408 L432 414 L446 420 Z" fill="#141414" />
      <g fontFamily="Sono, monospace" fontSize="15" textAnchor="middle">
        <circle cx="294" cy="444" r="15" fill="#2F55D4" /><text x="294" y="449" fill="#FFFFFF">1</text>
        <circle cx="346" cy="444" r="15" fill="#6E9FDF" /><text x="346" y="449" fill="#141414">2</text>
        <circle cx="414" cy="444" r="15" fill="#F0AE35" /><text x="414" y="449" fill="#141414">3</text>
        <circle cx="466" cy="444" r="15" fill="#E5512C" /><text x="466" y="449" fill="#141414">4</text>
      </g>
      <g fontSize="13" fontFamily="Questrial, sans-serif" fill="#5B5853" textAnchor="middle"><text x="320" y="484">comprendre</text><text x="440" y="484">agir</text></g>
    </svg>
  );
}
