# SSOP miniatures-cartes

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Miniature d'une carte | les six recadrages 4:5 validés dans la version 3 de l'artefact, copiés tels quels dans `public/visuals/carte-<page>.jpg` | le fond de la carte du service dans « Découvrez nos autres services » | le `src` d'`Image` par son chemin, en `fill` et `object-cover`, avec son texte alternatif | `Service` prend `image` et `alt`, tous deux requis | une carte sans visuel ou sans texte alternatif ; une miniature recadrée ou retouchée |
| Flou progressif | `hero.module.css`, déplacé sans changement | le bas du hero et le bas de chaque carte | `ProgressiveBlur` | huit couches de flou masquées en dégradé, sur 20 % de la hauteur ; `veiled` ajoute dessous un voile noir de 0 à 45 %, limité à sa zone | deux copies du flou qui divergent ; un voile qui déborde de la zone du flou ; un hero de `/` voilé |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ProgressiveBlur` | `progressive_blur.module.css` | `veiled?` | le flou en bas de son parent positionné, voilé ou non | `src/app/_components/progressive_blur.tsx` |
| `Hero` | `ProgressiveBlur` | inchangés | le hero, son flou rendu par `ProgressiveBlur` | `src/app/_components/hero.tsx` |
| `ServicesSection` | `ProgressiveBlur`, les six miniatures | `current`, inchangé | les cartes, chacune sur sa miniature, le titre sur le flou voilé | `src/app/_components/services_section.tsx` |

Edges : `ProgressiveBlur` dans `Hero` et `ServicesSection`.

1. `ProgressiveBlur`
2. `Hero`, `ServicesSection`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ProgressiveBlur` | le dessin du flou progressif et de son voile | son parent est positionné et rogne ce qui déborde ; `veiled` pour le voile noir ; le contenu à garder net vient après lui, positionné |
| `ServicesSection` | les cartes des services, leurs miniatures et leurs titres | `current` retire la carte de la page courante |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
