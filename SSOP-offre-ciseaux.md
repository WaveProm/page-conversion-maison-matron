# SSOP offre-ciseaux

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Offre d'une page de service | la fiche de la page | la section de l'offre, son titre et son fond | la prop `offer` de `ServicePage` | `{ discount: string; visual?: ReactNode }`, `CurtainWrappedGifts` quand `visual` manque | un fond d'offre propre à /canapes écrit par une branche de code ; une page sans fond |
| Vidéo des ciseaux | `ciseaux-cuir.mp4` et son poster, déplacés de `public/visuals/` vers `public/video/`, sans changement | le fond de l'offre de /canapes, sous le voile de `OfferSection` | `AutoplayVideo` en `cover`, son poster par son chemin sous `/video/` | `ScissorsThroughLeather`, une vidéo de fond muette, en boucle, démarrée à l'entrée à l'écran, `aria-hidden` | un fichier copié en deux endroits ; la vidéo déclarée deux fois ; une `figure` qui pousse la hauteur de la section |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ScissorsThroughLeather` | `public/video/ciseaux-cuir.mp4`, son poster, `AutoplayVideo` | aucun | la vidéo des ciseaux en fond | `src/app/_components/visuals.tsx` |
| `ServicePage` | `OfferSection`, `CurtainWrappedGifts` | la fiche, `offer` devenu `{ discount; visual? }` | l'offre avec le fond de la fiche ou les cadeaux | `src/app/_components/service_page.tsx` |
| les cinq pages | `ServicePage`, `ScissorsThroughLeather` | aucun | la fiche, `offer.discount` ; /canapes avec `offer.visual` | `src/app/{canapes,fauteuils,restauration-meubles,rideaux-sur-mesure,sur-mesure}/page.tsx` |

Edges : `ScissorsThroughLeather` dans /canapes ; `ServicePage` dans les cinq pages.

1. `ScissorsThroughLeather`, `ServicePage`
2. les cinq pages

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | le texte commun de l'offre et son fond par défaut | `offer.visual` remplace les cadeaux, et se pose en fond plein cadre |
| `ScissorsThroughLeather` dans `visuals.tsx` | la vidéo des ciseaux et ses fichiers | rien : aucun prop ; c'est un fond, sans libellé |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| lecture de la vidéo | `AutoplayVideo`, inchangé | lui seul | lui seul |
