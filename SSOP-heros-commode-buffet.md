# SSOP heros-commode-buffet

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Commode marquetée | `hero-restauration/commode-872ece78.png`, 2752 x 1536, fond studio blanc, fournie par l'humain | le hero de /restauration-meubles | le `src` de `Image` par son chemin, `fill`, résolu par l'optimiseur | `public/visuals/commode-marqueterie.jpg`, la source en JPEG qualité 90, sans recadrage ni retouche, en `fill` et `object-cover` | une image recadrée ou retouchée à la conversion ; un visuel déclaré deux fois |
| Buffet en loupe | `hero-sur-mesure/buffet-13d7c044.png`, 2752 x 1536, fond studio blanc, fournie par l'humain | le hero de /sur-mesure | le `src` de `Image` par son chemin, `fill`, résolu par l'optimiseur | `public/visuals/buffet-loupe.jpg`, même traitement | la même |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `MarquetryChest`, `BurlSideboard` | les deux fichiers | aucun | chaque meuble, qui remplit son premier parent positionné | `src/app/_components/visuals.tsx` |
| /restauration-meubles, /sur-mesure | les deux visuels, `ServicePage` | aucun | la fiche, `hero.visual` posé sur le meuble | `src/app/{restauration-meubles,sur-mesure}/page.tsx` |

Edges : `MarquetryChest` dans /restauration-meubles, `BurlSideboard` dans /sur-mesure.

1. `MarquetryChest`, `BurlSideboard`
2. les deux pages

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `MarquetryChest` et `BurlSideboard` dans `visuals.tsx` | chaque meuble, son fichier et son texte alternatif | rien : aucun prop, ils remplissent leur premier parent positionné |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
