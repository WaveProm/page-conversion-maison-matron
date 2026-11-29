# SSOP ebeniste-atelier

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Vidéo de l'ébéniste | la source Artlist de l'humain, 17,88 s, 1920 x 784 | `public/visuals/ebeniste-atelier.mp4` et son poster, de 8 s à la fin, sans son | l'encodage ffmpeg, H.264 libx264 preset slow CRF 22, comme `ciseaux-cuir.mp4` | `CarpenterAtWork`, une `figure` d'`AutoplayVideo` muette, en boucle, démarrée à l'entrée à l'écran, son poster la première image | un visuel déclaré deux fois ; une piste son ; la source modifiée |
| Visuels des bénéfices de /restauration-meubles et /sur-mesure | la fiche de la page | la section des bénéfices, modèle empilé | `benefits.visual` | un fragment, le visuel existant puis `CarpenterAtWork` | la vidéo placée hors des bénéfices |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `CarpenterAtWork` | `ebeniste-atelier.mp4`, son poster, `AutoplayVideo` | aucun | la vidéo de l'ébéniste | `src/app/_components/visuals.tsx` |
| /restauration-meubles, /sur-mesure | `ServicePage`, `CarpenterAtWork` | aucun | la fiche, la vidéo sous le visuel des bénéfices | `src/app/{restauration-meubles,sur-mesure}/page.tsx` |

Edges : `CarpenterAtWork` dans les deux pages.

1. `CarpenterAtWork`
2. /restauration-meubles, /sur-mesure

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `CarpenterAtWork` dans `visuals.tsx` | la vidéo, ses fichiers et son libellé | rien : aucun prop |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| lecture de la vidéo | `AutoplayVideo`, inchangé | lui seul | lui seul |
