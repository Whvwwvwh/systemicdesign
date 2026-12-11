# Polices

La police principale du site est **ITC Avant Garde Gothic**. Elle est sous licence commerciale (Monotype) : ses fichiers ne sont pas fournis dans ce dépôt.

## Ajouter ITC Avant Garde

1. Vérifiez que votre licence couvre l'usage **web** (webfont). Une licence desktop ne suffit pas.
2. Déposez les fichiers `.woff2` ici, par exemple :
   - `ITCAvantGardeGothic-Book.woff2` (400)
   - `ITCAvantGardeGothic-Medium.woff2` (500)
   - `ITCAvantGardeGothic-Demi.woff2` (600)
3. Décommentez le bloc `@font-face` en haut de `app/globals.css` et ajustez les noms de fichiers.

Tant que les fichiers sont absents, le site s'affiche avec **Questrial** (Google Fonts), puis Futura et Jost si elles sont installées. La police mono est **Sono**.
