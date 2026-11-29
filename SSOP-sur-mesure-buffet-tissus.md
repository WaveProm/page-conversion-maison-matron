# SSOP sur-mesure-buffet-tissus

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Sources d'une page de service, tissus ou chaisier | la fiche de la page | une section par source, dans l'ordre | la prop `sources` de `ServicePage` | `source[]`, chaque `source` valant `{ kind: "fabrics"; visual?: ReactNode }` ou `{ kind: "chairmaker"; visual: ReactNode }` | une page à deux sources, /sur-mesure, écrite par une branche de code ; une page limitée à une seule |
| Buffet en teck | `public/visuals/buffet.jpg`, 3000 x 2000, repris du parent de 047712d sans changement | le bloc du service de /sur-mesure | le `src` de `Image` par son chemin, avec sa largeur et sa hauteur | `TeakSideboard`, une `figure` et son texte alternatif d'avant, dans le modèle empilé | un visuel déclaré deux fois, ou un texte alternatif réécrit |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `TeakSideboard` | `buffet.jpg` | aucun | le buffet en teck | `src/app/_components/visuals.tsx` |
| `ServicePage` | `FabricsSection`, `VisualSection` | la fiche, `sources` à la place de `sourcing` | la page, une section par source après les blocs du service, et une ligne vide entre la question du désir et « Vous êtes bien tombé. » | `src/app/_components/service_page.tsx` |
| les cinq pages | `ServicePage`, `TeakSideboard` | aucun | la fiche avec `sources` ; /sur-mesure y met le chaisier puis les tissus, et le buffet à son service | `src/app/{rideaux-sur-mesure,canapes,fauteuils,sur-mesure,restauration-meubles}/page.tsx` |

Edges : `TeakSideboard` dans /sur-mesure ; `ServicePage` dans les cinq pages.

1. `TeakSideboard`, `ServicePage`
2. les cinq pages

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | l'ordre des sections, le texte commun de chaque source et celui du désir | `sources` est une liste, rendue dans son ordre, comme `services` |
| `TeakSideboard` dans `visuals.tsx` | le buffet, son fichier et son texte alternatif | rien : aucun prop |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
