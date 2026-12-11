# Systemic Design, le site

Site pédagogique et ludique sur le **Systemic Design Framework** du Design Council (2021) : maquettes 3D explorables, comparatif de 6 frameworks, quiz et jeux.

Stack : Next.js 14 (App Router), React 18, TypeScript, three.js via @react-three/fiber. Aucune base de données, aucune variable d'environnement : tout est statique.

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # vérifie que tout compile
```

Node 18.17 ou plus récent.

## Mettre en ligne sur Vercel

1. **Créer le dépôt git**
   ```bash
   git init
   git add .
   git commit -m "Site Systemic Design, première version"
   git branch -M main
   ```
2. **Pousser sur GitHub** : créez un dépôt vide (sans README) sur github.com, puis
   ```bash
   git remote add origin https://github.com/<vous>/systemicdesign.git
   git push -u origin main
   ```
3. **Importer sur Vercel** : vercel.com → *Add New… → Project* → choisissez le dépôt.
   - Framework Preset : **Next.js** (détecté automatiquement)
   - Build Command, Output Directory : laisser par défaut
   - Root Directory : la racine du dépôt
4. **Deploy**. Chaque `git push` sur `main` redéploie ensuite le site ; chaque branche reçoit une URL de prévisualisation.

## Organisation

| Dossier | Contenu |
|---|---|
| `app/` | Les pages (une route par dossier) |
| `components/` | Explorer de maquette, modèle 3D, jeux, quiz, navigation |
| `lib/data.ts` | **Tout le contenu** : textes, frameworks, quiz, jeux, glossaire |
| `public/maquettes/` | Rendus Blender : image, carte d'index `idx.png`, surbrillances `hl_*`, vues isolées `iso_*` |
| `public/models/` | Modèles 3D `.glb` compressés (meshopt) |
| `public/fonts/` | À remplir avec ITC Avant Garde (voir son README) |

Pour modifier un texte, éditez `lib/data.ts` : les pages se mettent à jour seules.

## Plan du site

- `/` accueil, framework intégré (schéma simple ou 3D)
- `/comprendre`, `/comprendre/systeme`, `/comprendre/complexite`, `/comprendre/leviers`
- `/framework`, `/framework/phases`, `/framework/activites`, `/framework/principes`, `/framework/roles`, `/framework/toolkit`
- `/comparer` (matrice, quiz, mise en place) et `/comparer/[framework]`
- `/jouer` et `/jouer/[jeu]` (3 jeux jouables, 6 en préparation)
- `/ressources`, `/ressources/cas`

## Sources et licences

- Design Council, *Beyond Net Zero: A Systemic Design Approach* (2021), CC BY 4.0. Schémas redessinés, avec attribution.
- Donella Meadows, *Thinking in Systems* (2008) et *Leverage Points* (1999).
- Les synthèses du comparatif et les étapes de mise en place sont celles du site, signalées comme telles sur les pages.
