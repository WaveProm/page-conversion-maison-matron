# SSOP couturiere-tissus-sans-visuel

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Vidéo de la couturière | `public/visuals/sewing-beads.mp4` et `public/visuals/sewing-beads-poster.jpg`, repris du parent de 047712d sans changement | les bénéfices de /rideaux-sur-mesure, sous `BlackDamaskCurtain` | `AutoplayVideo`, le `src` par son chemin et le poster importé | `SewingBeads`, une `figure` et son libellé d'avant | un visuel déclaré deux fois, ou un libellé réécrit |
| Visuels des bénéfices de /rideaux-sur-mesure | la fiche de la page | la section des bénéfices, dans le modèle empilé | le champ `visual` de `benefits` | un fragment, `BlackDamaskCurtain` puis `SewingBeads`, comme les deux canapés de /canapes | un second visuel placé hors des bénéfices |
| Source `fabrics` des pages de service | la fiche de la page | la section des tissus, logos sur la bande noire | la prop `sources` de `ServicePage` | `{ kind: "fabrics"; materials? }`, aucune fiche ne passant `visual` | une section des tissus de page de service rendue avec un visuel latéral |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `SewingBeads` | `sewing-beads.mp4`, `sewing-beads-poster.jpg`, `AutoplayVideo` | aucun | la vidéo de la couturière | `src/app/_components/visuals.tsx` |
| /rideaux-sur-mesure | `ServicePage`, `BlackDamaskCurtain`, `SewingBeads` | aucun | la fiche, ses bénéfices aux deux visuels, sa source `fabrics` sans visuel | `src/app/rideaux-sur-mesure/page.tsx` |
| /fauteuils | `ServicePage` | aucun | la fiche, sa source `fabrics` sans visuel | `src/app/fauteuils/page.tsx` |

Edges : `SewingBeads` dans /rideaux-sur-mesure.

1. `SewingBeads`, /fauteuils
2. /rideaux-sur-mesure

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `SewingBeads` dans `visuals.tsx` | la vidéo de la couturière, ses fichiers et son libellé | rien : aucun prop |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| lecture de la vidéo | `AutoplayVideo`, inchangé | lui seul | lui seul |
