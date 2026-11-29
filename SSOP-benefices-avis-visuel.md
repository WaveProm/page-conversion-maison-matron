# SSOP benefices-avis-visuel

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Bénéfices d'une page de service | la fiche de la page | la section des bénéfices, seule à la place des bénéfices et du service | la prop `benefits` de `ServicePage` | `{ title; verb; effort; finish; proof?: ReactNode; visual: ReactNode }`, `visual` tenant un visuel ou plusieurs, empilés dans leur ordre | une section des bénéfices sans visuel ; un avis ou un visuel rendu hors de la section qui l'absorbe |
| Texte du service | la fiche de la page | aucune : n'est plus rendu | la prop `services` de `ServicePage`, jamais lue | `{ title; artisans; work }[]`, sans `anchor`, `visual` ni `proof` | une ancre `#tissu` ou `#cuir` rendue ; un visuel ou un avis laissé dans un bloc que rien ne rend |
| Chesterfield bordeaux | `public/visuals/canape-chesterfield-cuir.jpg`, 2752 x 1536, repris du parent de 047712d sans changement | les bénéfices de /canapes, au-dessus de `LionHeadSofa` | le `src` de `Image` par son chemin, avec sa largeur et sa hauteur | `OxbloodChesterfield`, une `figure` et son texte alternatif d'avant | un visuel déclaré deux fois, ou un texte alternatif réécrit |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `OxbloodChesterfield` | `canape-chesterfield-cuir.jpg` | aucun | le Chesterfield bordeaux | `src/app/_components/visuals.tsx` |
| `ServicePage` | `VisualSection` | la fiche, `benefits` avec `proof` et `visual` | la page sans section du service, les bénéfices avec l'avis sous le titre et le visuel sous le texte | `src/app/_components/service_page.tsx` |
| les cinq pages | `ServicePage`, `OxbloodChesterfield` | aucun | la fiche, l'avis et le visuel passés de `services` à `benefits` ; /canapes avec son nouveau titre et ses deux visuels | `src/app/{canapes,fauteuils,restauration-meubles,rideaux-sur-mesure,sur-mesure}/page.tsx` |

Edges : `OxbloodChesterfield` dans /canapes ; `ServicePage` dans les cinq pages.

1. `OxbloodChesterfield`, `ServicePage`
2. les cinq pages

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | l'ordre des sections et le texte commun des bénéfices | `benefits.visual` est requis et se rend dans le modèle empilé, plusieurs visuels l'un sous l'autre ; `benefits.proof` se rend sous le titre ; `services` n'est plus rendu |
| `OxbloodChesterfield` dans `visuals.tsx` | le Chesterfield, son fichier et son texte alternatif | rien : aucun prop |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
