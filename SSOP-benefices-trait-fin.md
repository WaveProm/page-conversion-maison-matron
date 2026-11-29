# SSOP benefices-trait-fin

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Séparateur entre l'avis et la liste des bénéfices | `ServicePage` | la colonne de texte des bénéfices, sur chaque page qui a un avis | le JSX de `ServicePage` | un `hr` d'un pixel, gris clair, 32 px au-dessus et au-dessous | les cinq icônes de la marque dans une colonne de texte ; un séparateur entre deux sections changé |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ServicePage` | aucun nouveau | la fiche, inchangée | les bénéfices, l'avis puis le trait fin puis la liste | `src/app/_components/service_page.tsx` |

Edges : aucun nouveau.

1. `ServicePage`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | le dessin du séparateur des bénéfices | rien de nouveau : il suit l'avis quand la fiche en a un |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
