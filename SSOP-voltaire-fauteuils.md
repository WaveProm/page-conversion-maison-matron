# SSOP voltaire-fauteuils

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Vidéo verticale du Voltaire | `VoltaireOrbitalMacro`, 1080 x 1920, inchangé et partagé avec `/` | les bénéfices de /fauteuils, sous `FiveChairs` | `PortraitVideo`, qui borne la vidéo à la hauteur de l'écran et la centre | la vidéo à sa largeur naturelle pour la hauteur de l'écran, au plus la largeur de la colonne, le blanc libre de part et d'autre, sans recadrage | une vidéo verticale étirée à pleine largeur, plus haute que l'écran ; une vidéo recadrée ; `/` modifiée |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `PortraitVideo` | aucun | `children` | la vidéo enfant centrée, bornée à la hauteur de l'écran | `src/app/_components/portrait_video.tsx` |
| /fauteuils | `ServicePage`, `FiveChairs`, `PortraitVideo`, `VoltaireOrbitalMacro` | aucun | la fiche, les bénéfices avec `FiveChairs` puis le Voltaire centré | `src/app/fauteuils/page.tsx` |

Edges : `PortraitVideo` dans /fauteuils.

1. `PortraitVideo`
2. /fauteuils

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `PortraitVideo` | comment une vidéo verticale tient dans une colonne pleine largeur | elle entoure une vidéo verticale ; la vidéo garde son ratio et ne dépasse ni la hauteur de l'écran ni la largeur de la colonne |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| lecture de la vidéo | `AutoplayVideo`, inchangé | lui seul | lui seul |
