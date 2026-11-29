# SSOP vitesse-visuels-sans-perte

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Fichier d'un visuel rendu par `/`, `/fauteuils`, `/canapes`, `/restauration-meubles`, `/sur-mesure` ou `/rideaux-sur-mesure` | `public/` et `src/app/` | le navigateur, par l'optimiseur de `next/image` ou tel quel | le fichier sur le disque, remplacé sous son nom | JPEG réécrit par `jpegtran` sans décodage, PNG au même flux de pixels recompressé, SVG allégé par svgo sans arrondi de tracé ; mêmes dimensions, même profil ICC | un pixel qui diffère de la source, `magick compare -metric AE` différent de 0 |
| Feuille de style du site | le CSS que construit Next | le `<head>` de chaque page | `experimental.inlineCss` de `next.config.ts` | un `<style>` par feuille, les mêmes règles dans le même ordre | une requête de CSS qui bloque le premier rendu |
| Moment où se charge la photo d'archive | `HeritageSection` | le navigateur | les props de son `Image` | chargement différé, comme toute image sous la ligne de flottaison | une image sous la ligne de flottaison préchargée devant le hero |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| les visuels sans perte | les fichiers sources | aucun | les mêmes chemins, plus légers | `public/**`, `src/app/apple-icon.png`, `src/app/icon.svg` |
| `nextConfig` | aucun nouveau | aucun | `experimental.inlineCss: true` en plus | `next.config.ts` |
| `HeritageSection` | aucun nouveau | `action`, `proof`, inchangés | la section, sa photo sans `preload` | `src/app/_components/heritage_section.tsx` |

Edges : aucun.

1. les visuels sans perte, `nextConfig`, `HeritageSection`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `nextConfig` | la façon dont le CSS arrive au navigateur | rien de nouveau : les classes et les modules CSS s'écrivent comme avant |
| `HeritageSection` | le moment où se charge la photo d'archive | rien de nouveau |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des fichiers et des composants serveur | - | - | - |
