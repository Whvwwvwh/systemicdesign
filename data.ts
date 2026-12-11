// Contenu du site. Les termes officiels viennent du rapport du Design Council
// « Beyond Net Zero: A Systemic Design Approach » (2021, CC BY 4.0). Traductions : les nôtres.

export const COLORS = {
  explore: '#2F55D4', reframe: '#6E9FDF', create: '#F0AE35', catalyse: '#E5512C',
  enabling: '#2E7D5B', maker: '#7B5BD6', signal: '#E2401F', ink: '#141414', water: '#4F86C6',
};

export type El = {
  k: string; kind: string; fr: string; en?: string; color: string; ink: string;
  text: string; bullets?: string[]; src: string;
};

export type Maquette = {
  id: string; dir: string; image: string; alt: string; order: string[];
  els: Record<string, El>; glb?: string; iso: boolean;
};

const W = '#FFFFFF', K = '#141414';

export const TERRAIN: Maquette = {
  id: 'terrain', dir: '/maquettes/01-terrain', image: 'terrain.webp', glb: '/models/terrain.glb', iso: true,
  alt: 'Maquette 3D du Systemic Design Framework : un disque en quatre quartiers, deux pyramides en strates au centre et des épingles numérotées.',
  order: ['orientation', 'explore', 'reframe', 'create', 'catalyse', 'connections', 'leadership', 'continuing', 'route'],
  els: {
    orientation: { k: 'A', kind: 'Activité habilitante', fr: 'Orientation et cap', en: 'Orientation and vision setting', color: COLORS.enabling, ink: W,
      text: "Partir d'une vision partagée et porteuse d'espoir, comprendre le système plus large avant de plonger.", bullets: ['Une vision partagée', 'Comprendre le système plus large', 'À gauche du schéma : on commence par là'], src: 'Rapport, p. 46' },
    explore: { k: '1', kind: 'Phase', fr: 'Explorer', en: 'Explore', color: COLORS.explore, ink: W,
      text: 'Creuser le système et ses hypothèses, réunir des savoirs variés dont les voix marginalisées, cartographier les liens, prototyper tôt pour révéler le système.', bullets: ['Cartographier acteurs et liens', 'Chercher les causes profondes', 'Prototyper tôt'], src: 'Double Diamond : Discover · p. 50-51' },
    reframe: { k: '2', kind: 'Phase', fr: 'Recadrer', en: 'Reframe', color: COLORS.reframe, ink: K,
      text: "Synthétiser, regarder sous d'autres angles, recartographier le système avec un nouveau but, cibler ou élargir le brief.", bullets: ['Synthétiser', "Changer d'angle", 'Reformuler le brief'], src: 'Double Diamond : Define · p. 50-51' },
    create: { k: '3', kind: 'Phase', fr: 'Créer', en: 'Create', color: COLORS.create, ink: K,
      text: "Penser grand : un portefeuille d'interventions à 3 niveaux (produits, services et lieux ; politiques et normes ; récits et mentalités), viser un point de levier.", bullets: ["Un portefeuille d'interventions", 'Penser grand', 'Viser un point de levier'], src: 'Double Diamond : Develop · p. 50-51' },
    catalyse: { k: '4', kind: 'Phase', fr: 'Catalyser', en: 'Catalyse', color: COLORS.catalyse, ink: K,
      text: "Fabriquer et prototyper, tester les conséquences sur tout le système, définir des indicateurs d'impact, raconter pour rallier un mouvement.", bullets: ['Prototyper et tester les effets', 'Des indicateurs', "Passer à l'échelle, porter le récit"], src: 'Double Diamond : Deliver · p. 50-51' },
    connections: { k: 'B', kind: 'Activité habilitante', fr: 'Connexions et relations', en: 'Connections and relationships', color: COLORS.enabling, ink: W,
      text: 'Construire la confiance, cartographier les parties prenantes humaines et naturelles, tout au long du projet.', bullets: ['Réunir des acteurs qui ne se parlent pas', 'Entretenir la confiance'], src: 'Rapport, p. 46' },
    leadership: { k: 'C', kind: 'Activité habilitante', fr: 'Leadership et récit', en: 'Leadership and storytelling', color: COLORS.enabling, ink: W,
      text: 'Chacun peut mener : agir selon ses valeurs, raconter ce qui pourrait être possible, inspirer.', bullets: ['Raconter pour rallier', 'Incarner la vision'], src: 'Rapport, p. 46' },
    continuing: { k: 'D', kind: 'Activité habilitante', fr: 'Poursuivre le chemin', en: 'Continuing the journey', color: COLORS.enabling, ink: W,
      text: 'Le projet ne s\'arrête pas à la livraison : faire le bilan, observer les effets sur le système, consolider les alliances.', bullets: ['Suivre les effets', 'Transmettre et relancer'], src: 'Rapport, p. 46' },
    route: { k: '∞', kind: 'Dynamique', fr: 'Les boucles', en: 'Iteration', color: K, ink: '#ECE9E3',
      text: "Les phases du milieu peuvent se suivre, mais bouclent le plus souvent d'avant en arrière. Revenir en arrière n'est pas un échec.", src: 'Rapport, p. 47' },
  },
};

export const PRINCIPES: Maquette = {
  id: 'principes', dir: '/maquettes/03-equipe-principes', image: 'roles.webp', glb: '/models/roles.glb', iso: true,
  alt: "Maquette éclatée : quatre quartiers colorés portant un objet par rôle, et six socles sur un anneau rouge, un par principe.",
  order: ['p_people', 'p_inclusive', 'p_zoom', 'p_collab', 'p_testing', 'p_circular', 'r_thinker', 'r_leader', 'r_maker', 'r_connector'],
  els: {
    p_people: { k: 'P1', kind: 'Principe', fr: 'Centré sur les personnes et la planète', en: 'People and planet centred', color: COLORS.signal, ink: W, text: 'Se concentrer sur les bénéfices partagés de tous les êtres vivants.', src: 'Rapport, p. 43' },
    p_inclusive: { k: 'P2', kind: 'Principe', fr: 'Inclure et accueillir la différence', en: 'Inclusive and welcoming difference', color: COLORS.signal, ink: W, text: 'Créer des espaces et un langage communs et sûrs pour faire entrer des points de vue multiples et marginalisés.', src: 'Rapport, p. 43' },
    p_zoom: { k: 'P3', kind: 'Principe', fr: 'Zoomer et dézoomer', en: 'Zooming in and out', color: COLORS.signal, ink: W, text: "Du micro au macro, de la cause racine à la vision porteuse d'espoir, du présent au futur, du personnel au système plus large.", src: 'Rapport, p. 43' },
    p_collab: { k: 'P4', kind: 'Principe', fr: 'Collaborer et relier', en: 'Collaborating and connecting', color: COLORS.signal, ink: W, text: "Voir un projet comme un élément d'un mouvement plus large pour le changement.", src: 'Rapport, p. 43' },
    p_testing: { k: 'P5', kind: 'Principe', fr: 'Tester et faire grandir les idées', en: 'Testing and growing ideas', color: COLORS.signal, ink: W, text: "Fabriquer des choses pour voir comment elles fonctionnent, et aider d'autres choses à émerger.", src: 'Rapport, p. 43' },
    p_circular: { k: 'P6', kind: 'Principe', fr: 'Circulaire et régénératif', en: 'Circular and regenerative', color: COLORS.signal, ink: W, text: 'Partir des ressources existantes, physiques et sociales, et chercher à les réutiliser, les entretenir et les faire grandir.', src: 'Rapport, p. 43' },
    r_thinker: { k: 'R1', kind: 'Rôle', fr: 'Penseur système', en: 'System thinker', color: COLORS.explore, ink: W, text: "Voir comment tout est interconnecté dans une vue d'ensemble, et zoomer entre le micro et le macro, à travers les silos.", src: 'Rapport, p. 44' },
    r_leader: { k: 'R2', kind: 'Rôle', fr: 'Leader et conteur', en: 'Leader and storyteller', color: COLORS.create, ink: K, text: "Raconter une belle histoire de ce qui pourrait être possible et de pourquoi c'est important, obtenir l'adhésion à tous les niveaux, tenir bon jusqu'au bout.", src: 'Rapport, p. 44' },
    r_maker: { k: 'R3', kind: 'Rôle', fr: 'Designer et fabricant', en: 'Designer and maker', color: COLORS.maker, ink: W, text: "Comprendre la puissance des outils de design et d'innovation, avoir les compétences pour faire advenir les choses, et les mettre en œuvre tôt.", src: 'Rapport, p. 44' },
    r_connector: { k: 'R4', kind: 'Rôle', fr: 'Connecteur et rassembleur', en: 'Connector and convener', color: COLORS.enabling, ink: W, text: "Avoir de bonnes relations, créer des espaces où des personnes d'horizons différents se retrouvent, relier les points pour créer un mouvement plus large.", src: 'Rapport, p. 44' },
  },
};

export const SYSTEME: Maquette = {
  id: 'systeme', dir: '/maquettes/04-systeme', image: 'network.webp', glb: '/models/network.glb', iso: true,
  alt: 'Maquette d’un système : des nœuds bleus reliés par des liens jaunes, un drapeau rouge au centre, et une boucle verte fléchée entre trois nœuds.',
  order: ['elements', 'links', 'purpose', 'loops'],
  els: {
    elements: { k: '1', kind: 'Notion', fr: 'Les éléments', en: 'Elements', color: COLORS.explore, ink: W, text: "Les pièces du système : des personnes, des lieux, des objets, des organisations. Ce sont les plus visibles, mais pas les plus importantes.", src: 'Donella Meadows, Thinking in Systems' },
    links: { k: '2', kind: 'Notion', fr: 'Les interconnexions', en: 'Interconnections', color: COLORS.create, ink: K, text: "Ce qui relie les éléments : des flux de matière, d'argent, d'information, des règles. Changez les liens et le système change.", src: 'Donella Meadows, Thinking in Systems' },
    purpose: { k: '3', kind: 'Notion', fr: 'La finalité', en: 'Function or purpose', color: COLORS.signal, ink: W, text: "Ce vers quoi le système tend réellement, qui se lit à son comportement plutôt qu'à ses discours. C'est souvent la partie la moins visible.", src: 'Donella Meadows, Thinking in Systems' },
    loops: { k: '4', kind: 'Notion', fr: 'La boucle de rétroaction', en: 'Feedback loop', color: COLORS.enabling, ink: W, text: "Un effet qui revient sur sa propre cause : A agit sur B, B sur C, et C revient sur A. Les flèches vertes montrent ce sens unique. Une boucle peut stabiliser un système ou l'emballer.", src: 'Donella Meadows, Thinking in Systems' },
  },
};

export const ROLES: Maquette = {
  id: 'roles', dir: '/maquettes/07-roles', image: 'people.webp', glb: '/models/people.glb', iso: true,
  alt: 'Quatre personnages stylisés : une loupe levée, un drapeau sur une caisse, un établi, des fils tendus entre des personnes.',
  order: ['r_thinker', 'r_leader', 'r_maker', 'r_connector'],
  els: {
    r_thinker: { ...PRINCIPES.els.r_thinker, bullets: ['Pose : loupe levée sur un petit réseau'] },
    r_leader: { ...PRINCIPES.els.r_leader, bullets: ['Pose : sur une caisse, drapeau levé'] },
    r_maker: { ...PRINCIPES.els.r_maker, bullets: ["Pose : à l'établi, il fabrique"] },
    r_connector: { ...PRINCIPES.els.r_connector, bullets: ['Pose : bras ouverts, il tient les fils'] },
  },
};

export const FRAMEWORKS = [
  { slug: 'double-diamond', name: 'Double Diamond', color: COLORS.explore, origin: 'Design Council, 2004', shape: '2 losanges', steps: 'Discover, Define, Develop, Deliver', duration: 'Non fixée', team: 'Designers et non-designers', scope: 'Un projet, un problème', end: 'Une solution livrée', strength: 'Simple, partagé par tous', limit: 'Se lit en ligne droite', why: 'Votre problème est bien posé et tient dans un projet : diverger puis converger, deux fois, suffit à livrer une bonne solution.' },
  { slug: 'design-thinking', name: 'Design Thinking', color: COLORS.create, origin: 'd.school de Stanford, fondée en 2005', shape: '5 modes', steps: 'Empathize, Define, Ideate, Prototype, Test', duration: "De l'atelier au projet", team: 'Équipe pluridisciplinaire', scope: 'Un produit ou un service', end: 'Des prototypes testés', strength: "L'empathie comme point de départ", limit: "Reste à l'échelle de l'utilisateur", why: "Vous partez des gens : l'empathie et le prototypage rapide vous aideront à comprendre un usage avant de concevoir." },
  { slug: 'design-sprint', name: 'Design Sprint', color: COLORS.catalyse, origin: 'Jake Knapp, Google puis GV, depuis 2010 ; livre en 2016', shape: '5 jours', steps: 'Map, Sketch, Decide, Prototype, Test', duration: '5 jours, fixes', team: '7 personnes au plus, dont un Décideur et un Facilitateur', scope: 'Une question produit', end: 'Un prototype testé avec 5 clients', strength: 'Trancher vite', limit: 'Une seule question, pas le système', why: 'Vous avez une question produit précise et peu de temps : cinq jours pour décider et tester avec de vrais clients.' },
  { slug: 'systemic-design-toolkit', name: 'Systemic Design Toolkit', color: COLORS.enabling, origin: 'Namahn et shiftN, 2016', shape: 'Spirale de 7 étapes', steps: "Cadrer, écouter, comprendre, futur souhaité, possibles, modèle d'intervention, transition", duration: 'Non fixée, un atelier par étape', team: 'Équipe projet et acteurs du système', scope: 'Un système et ses acteurs', end: "Un modèle d'intervention et un plan de transition", strength: 'Des canevas prêts à imprimer', limit: 'Demande une facilitation expérimentée', why: 'Votre défi touche un système et ses acteurs : sept étapes outillées pour passer de la compréhension à une transition.' },
  { slug: 'systems-oriented-design', name: 'Systems Oriented Design', color: COLORS.maker, origin: 'Birger Sevaldson, AHO (Oslo), dès 2005', shape: 'Une grande carte', steps: "Pas d'étapes fixes ; le gigamapping", duration: 'Non fixée', team: 'Designers et experts du domaine', scope: 'Des systèmes de systèmes', end: 'Une carte partagée du système (gigamap)', strength: "Voir la complexité d'un coup", limit: 'Cartes difficiles à lire pour un non-initié', why: "Il vous faut d'abord voir la complexité : une grande carte partagée pour aligner tout le monde." },
  { slug: 'systemic-design-framework', name: 'Systemic Design Framework', color: COLORS.signal, origin: 'Design Council, avril 2021', shape: 'Anneau et orbite', steps: 'Explore, Reframe, Create, Catalyse, qui bouclent, et 4 activités autour', duration: 'Non fixée ; le parcours continue après la livraison', team: "4 rôles partageables, plus des voix de l'intérieur et de l'extérieur du système", scope: 'Les personnes et la planète, plusieurs organisations', end: "Un portefeuille d'interventions à 3 niveaux et des indicateurs d'impact", strength: 'Prend en compte le travail invisible et la planète', limit: 'Cadre de haut niveau : peu de pas à pas, toolkit récent', why: "Plusieurs organisations, un enjeu pour les personnes et la planète, des effets qu'on ne lit qu'après coup : agir sur le système, avec ce qui l'entoure." },
] as const;

export const CRITERIA: [string, keyof (typeof FRAMEWORKS)[number]][] = [
  ['Origine', 'origin'], ['Forme', 'shape'], ['Étapes', 'steps'], ['Durée', 'duration'], ['Équipe', 'team'],
  ['Portée', 'scope'], ['À la fin', 'end'], ['Force', 'strength'], ['Limite', 'limit'],
];

export const MISE_EN_PLACE: Record<string, { need: string; res: string; src: string; steps: [string, string, string][] }> = {
  'double-diamond': { need: 'Une équipe de designers et de non-designers, un problème à résoudre.', res: 'La banque de méthodes du Framework for Innovation (Design Council, 2019).', src: 'Design Council, Double Diamond et Framework for Innovation',
    steps: [['01', 'Découvrir', 'Aller voir les personnes concernées, ne pas supposer.'], ['02', 'Définir', 'Resserrer sur un défi précis, formulé ensemble.'], ['03', 'Développer', 'Ouvrir à plusieurs réponses, co-concevoir.'], ['04', 'Livrer', 'Tester à petite échelle, écarter ce qui ne marche pas, améliorer.']] },
  'design-thinking': { need: 'Une équipe pluridisciplinaire, des utilisateurs à rencontrer, de quoi prototyper vite.', res: 'Le Design Thinking Bootleg de la d.school, des cartes de méthodes en accès libre.', src: 'd.school de Stanford',
    steps: [['01', 'Empathize', 'Observer et interroger les utilisateurs.'], ['02', 'Define', 'Écrire un point de vue sur leur besoin.'], ['03', 'Ideate', "Produire beaucoup d'idées avant de choisir."], ['04', 'Prototype', 'Fabriquer vite et pas cher.'], ['05', 'Test', 'Revenir vers les utilisateurs, recommencer.']] },
  'design-sprint': { need: '5 jours bloqués, 7 personnes au plus, un Décideur et un Facilitateur.', res: 'Le livre Sprint (Knapp, Zeratsky, Kowitz, 2016) et son guide officiel.', src: 'Sprint, 2016 · GV',
    steps: [['L', 'Map', 'Lundi : cartographier le problème, choisir une cible.'], ['M', 'Sketch', 'Mardi : chacun esquisse des solutions, seul.'], ['M', 'Decide', 'Mercredi : le Décideur tranche, on écrit le scénario.'], ['J', 'Prototype', 'Jeudi : un prototype réaliste en une journée.'], ['V', 'Test', 'Vendredi : 5 clients le testent en entretien.']] },
  'systemic-design-toolkit': { need: "Une équipe projet, des acteurs du système à associer, une facilitation à l'aise avec la pensée système.", res: "Les canevas imprimables de systemicdesigntoolkit.org (Namahn, shiftN), par exemple l'Actors Map.", src: 'Namahn et shiftN, 2016',
    steps: [['01', 'Cadrer le système', 'Qui et quoi sont concernés ?'], ['02', 'Écouter le système', 'Quels facteurs pèsent le plus ?'], ['03', 'Comprendre le système', "Qu'est-ce qui cause ce comportement ?"], ['04', 'Définir le futur souhaité', 'Une vision à long terme.'], ['05', 'Concevoir et accompagner', "Explorer les possibles, un modèle d'intervention, puis la transition."]] },
  'systems-oriented-design': { need: 'Du temps, de grands supports, des experts du domaine prêts à cartographier ensemble.', res: "Les publications de Birger Sevaldson et de l'AHO sur le gigamapping ; les symposiums RSD.", src: 'Systems Oriented Design, AHO',
    steps: [['01', 'Rassembler', "Réunir ce que l'on sait, sans trier trop tôt."], ['02', 'Cartographier en grand', 'Une gigamap : acteurs, flux, échelles, sur une seule surface.'], ['03', 'Lire la carte', 'Repérer les nœuds, les zones denses, les vides.'], ['04', 'Intervenir', 'Choisir où agir à partir de la carte, puis la mettre à jour.']] },
  'systemic-design-framework': { need: "Les 4 rôles couverts (une personne ou une équipe), des voix de l'intérieur et de l'extérieur du système, du temps au-delà de la livraison.", res: 'Le Systemic Design Toolkit du Design Council : 11 outils, dont Future Vision, Different Perspectives, Stakeholder Ecosystem et Unintended Consequences. Vidéos Characteristics of Changemakers et Designing for Legacy.', src: 'Design Council, 2021 et 2024 · CC BY 4.0',
    steps: [['A', "S'orienter", "Poser une vision partagée et porteuse d'espoir (outil Future Vision)."], ['1', 'Explorer', "Cartographier les acteurs humains et non humains (Stakeholder Ecosystem), réunir d'autres points de vue (Different Perspectives)."], ['2', 'Recadrer', 'Recartographier le système avec un nouveau but ; élargir ou cibler le brief.'], ['3·4', 'Créer et catalyser', "Un portefeuille d'interventions à 3 niveaux, puis tester ses effets sur tout le système (Unintended Consequences)."], ['D', 'Continuer', 'Faire le bilan, observer les effets, consolider les alliances (Designing for Legacy).']] },
};

export const FICHES: Record<string, { origine: string; forces: string; limites: string; face: string }> = {
  'double-diamond': { origine: "Né au Design Council, d'après l'observation des méthodes de nombreuses organisations.", forces: 'Simple à retenir, partagé par designers et non-designers.', limites: "Se lit en ligne droite et s'arrête à la livraison.", face: "Le cœur reste dans le Systemic Design Framework ; tout ce qui l'entoure s'ajoute." },
  'design-thinking': { origine: 'Popularisé par la d.school de Stanford et IDEO.', forces: "Part de l'empathie, prototype tôt.", limites: "Reste souvent à l'échelle d'un utilisateur ou d'un service.", face: 'Le Systemic Design Framework élargit la focale aux personnes et à la planète.' },
  'design-sprint': { origine: 'Créé par Jake Knapp chez Google, puis diffusé par GV.', forces: 'Une décision et un test en cinq jours.', limites: 'Une seule question, pas un système entier.', face: 'Utile pour tester une intervention pendant la phase Catalyse.' },
  'systemic-design-toolkit': { origine: 'Conçu par les agences Namahn et shiftN, publié en 2016.', forces: 'Des canevas concrets pour chaque étape.', limites: 'Demande une facilitation expérimentée.', face: 'Même ambition systémique, en sept étapes outillées plutôt que quatre phases et des activités.' },
  'systems-oriented-design': { origine: "Développé à l'école d'architecture et de design d'Oslo (AHO) par Birger Sevaldson.", forces: 'Le gigamapping rend la complexité visible.', limites: 'Les cartes sont denses pour un non-initié.', face: 'Une approche pour la phase Explorer : voir le système avant de le recadrer.' },
};

export const QUIZ: { t: string; a: [string, number[]][] }[] = [
  { t: "Combien d'organisations sont concernées ?", a: [['Une seule, la nôtre', [3, 2, 3, 0, 0, 0]], ['Quelques partenaires', [1, 1, 0, 2, 2, 2]], ['Beaucoup, publiques et privées', [0, 0, 0, 3, 2, 3]]] },
  { t: 'Votre problème est-il clairement posé ?', a: [["Oui, on sait ce qu'on cherche", [2, 0, 3, 0, 0, 0]], ['Il faudra le reformuler', [2, 2, 0, 2, 1, 2]], ['Personne ne le voit de la même façon', [0, 1, 0, 2, 3, 2]]] },
  { t: 'De combien de temps disposez-vous ?', a: [['Une semaine', [0, 1, 3, 0, 0, 0]], ['Quelques mois', [3, 2, 0, 2, 1, 1]], ['Plusieurs années', [0, 0, 0, 2, 2, 3]]] },
  { t: "Qu'est-ce qui compte d'abord ?", a: [["Les utilisateurs d'un service", [2, 3, 2, 0, 0, 0]], ['Le système et ses acteurs', [0, 0, 0, 3, 3, 2]], ['Les personnes et la planète', [0, 0, 0, 1, 1, 3]]] },
  { t: 'Cause et effet, dans votre situation :', a: [['On peut les prévoir', [3, 1, 2, 0, 0, 0]], ["On ne les lit qu'après coup", [0, 1, 0, 2, 2, 3]]] },
  { t: 'Que voulez-vous obtenir à la fin ?', a: [['Une solution livrée', [3, 1, 0, 0, 0, 0]], ['Un prototype testé', [0, 2, 3, 0, 0, 0]], ['Une carte partagée du système', [0, 0, 0, 1, 3, 1]], ["Un portefeuille d'interventions", [0, 0, 0, 2, 0, 3]]] },
];

export const GAMES = [
  { slug: 'baignoire', n: '01', kind: 'Simuler', title: 'La baignoire', does: "Garder le niveau d'eau sur l'objectif, avec les robinets, puis avec le flotteur ou en changeant l'objectif.", learn: "tourner un robinet est un levier faible, changer l'objectif un levier fort.", link: 'Leviers de Meadows · maquette 05', ready: true },
  { slug: 'zoom', n: '02', kind: 'Zoomer', title: 'Zoom', does: 'La même situation à 4 échelles, de la personne à la planète.', learn: 'on zoome pour trouver la cause, on dézoome pour la vision.', link: 'Principe Zoomer et dézoomer · maquette 06', ready: true },
  { slug: 'mission', n: '03', kind: 'Raconter', title: 'La mission', does: 'Une ville veut réduire ses déchets alimentaires : traverser les 4 phases en faisant des choix.', learn: 'ce que les activités habilitantes changent au résultat.', link: 'Les 4 phases et les 4 activités · maquette 01', ready: false },
  { slug: 'quel-role', n: '04', kind: 'Profil', title: 'Quel rôle êtes-vous ?', does: '8 questions, un profil parmi les 4 rôles.', learn: 'comment une équipe se répartit les rôles.', link: 'Les 4 rôles · maquette 07', ready: false },
  { slug: 'quiz', n: '05', kind: 'Quiz', title: 'Le quiz', does: 'Des questions pour vérifier ses acquis, chacune avec sa source.', learn: 'les notions clés, page du rapport à l’appui.', link: 'Tout le framework', ready: true },
  { slug: 'domino', n: '06', kind: 'Simuler', title: "L'effet domino", does: 'Poser une intervention sur le réseau et suivre ses effets sur 3 tours.', learn: 'une bonne idée a aussi des effets imprévus ; on les teste avant de grandir.', link: 'Phase Catalyse · maquette 04', ready: false },
  { slug: 'etages', n: '07', kind: 'Trier', title: 'Trois étages', does: 'Ranger 9 idées anti-gaspillage dans 3 niveaux : produits et lieux, politiques et normes, récits et mentalités.', learn: "un portefeuille qui agit à plusieurs niveaux tient mieux qu'une idée seule.", link: 'Phase Create · cartes', ready: false },
  { slug: 'courant', n: '08', kind: 'Retirer', title: 'Coupez le courant', does: 'Éteindre une activité habilitante à la fois et regarder la maquette se dégrader.', learn: 'le travail « invisible » tient le projet debout.', link: 'Les 4 activités · maquette 01', ready: false },
  { slug: 'boucle', n: '09', kind: 'Raconter', title: 'Ligne droite ou boucle ?', does: "Placer 8 moments d'un vrai projet sur une frise, puis voir la frise se replier en huit.", learn: "les phases bouclent d'avant en arrière, et c'est normal.", link: 'Rapport p. 47 · maquette 02', ready: false },
];

export const KNOWLEDGE_QUIZ: { q: string; a: string[]; ok: number; src: string }[] = [
  { q: 'Combien de phases compte le Systemic Design Framework ?', a: ['3', '4', '6'], ok: 1, src: 'Explore, Reframe, Create, Catalyse · p. 46' },
  { q: 'Quelle phase correspond à Discover dans le Double Diamond ?', a: ['Explore', 'Reframe', 'Catalyse'], ok: 0, src: 'p. 50-51' },
  { q: 'Les phases du milieu se suivent-elles toujours dans l’ordre ?', a: ['Oui, toujours', 'Elles bouclent le plus souvent'], ok: 1, src: 'p. 47' },
  { q: 'Combien de principes guident le framework ?', a: ['4', '6', '11'], ok: 1, src: 'p. 43' },
  { q: "Laquelle n'est pas une activité habilitante ?", a: ['Orientation et cap', 'Leadership et récit', 'Prototypage rapide'], ok: 2, src: 'p. 46' },
  { q: 'Combien d’outils compte le toolkit du Design Council ?', a: ['4', '11', '25'], ok: 1, src: 'Design Council, toolkit' },
];

export const LEVIERS = [
  ['12', 'Les constantes, paramètres et nombres'], ['11', 'La taille des stocks tampons'], ['10', 'La structure des stocks et des flux'],
  ['9', 'La durée des délais'], ['8', 'La force des boucles de régulation'], ['7', 'Le gain des boucles de renforcement'],
  ['6', "La structure des flux d'information"], ['5', 'Les règles du système'], ['4', "Le pouvoir de changer la structure du système"],
  ['3', 'Les objectifs du système'], ['2', "L'état d'esprit, le paradigme d'où vient le système"], ['1', 'Le pouvoir de dépasser les paradigmes'],
];

export const CAS = [
  'Zones humides de Salford', 'Membranes PVC des JO de Londres 2012', 'Exeter City Futures',
  'Emballages DS Smith', 'Snook et Safety Net Technologies', 'Fashion Revolution',
];

export const GLOSSAIRE = [
  ['Systemic Design', 'Systemic design', "Une approche du design qui travaille sur des systèmes entiers plutôt que sur un objet ou un service isolé."],
  ['Activités habilitantes', 'Enabling activities', 'Le travail autour des phases, souvent invisible : orientation, connexions, leadership, suite du parcours.'],
  ['Point de levier', 'Leverage point', 'Un endroit du système où un petit changement peut produire de grands effets (Donella Meadows).'],
  ['Boucle de rétroaction', 'Feedback loop', 'Un effet qui revient sur sa propre cause, pour stabiliser ou pour emballer un système.'],
  ['Portefeuille d’interventions', 'Portfolio of interventions', 'Plusieurs actions qui agissent ensemble à différents niveaux, plutôt qu’une solution unique.'],
  ['Gigamap', 'Gigamap', 'Une très grande carte qui rassemble acteurs, flux et échelles d’un système (Systems Oriented Design).'],
];

export const STAGES = [
  { n: '02', year: '2004', label: "L'ordre", title: 'Deux losanges, une flèche.', text: 'Le Double Diamond : découvrir, définir, développer, livrer. On ouvre, on resserre, deux fois, de gauche à droite.', img: 'stage0.webp', alt: 'Deux losanges plats tracés au sol, une flèche droite.' },
  { n: '03', year: '2019', label: 'Le cadre', title: 'Le schéma dans un cadre.', text: 'Le Framework for Innovation entoure les losanges de principes, d’une banque de méthodes et d’une culture de travail.', img: 'stage1.webp', alt: 'Les mêmes losanges, entourés d’un cadre gradué.' },
  { n: '04', year: '2021', label: 'Le relief', title: 'On creuse, on boucle.', text: 'Les phases changent de nom pour changer de réflexe : explorer, recadrer, créer, catalyser. Elles bouclent au lieu de se suivre.', img: 'stage2.webp', alt: 'Des pyramides colorées reliées par une boucle en huit.' },
  { n: '05', year: '2021', label: 'Le système', title: 'Le terrain autour.', text: 'Vision, relations, leadership, suite du parcours : le travail rarement reconnu ou financé, qui compte pourtant pour changer un système.', img: 'stage3.webp', alt: 'La maquette complète avec les 4 activités autour des pyramides.' },
];

export const NAV = [
  ['Comprendre', '/comprendre'], ['Le framework', '/framework'], ['Comparer et choisir', '/comparer'],
  ['Jouer pour comprendre', '/jouer'], ['Ressources', '/ressources'],
] as const;
