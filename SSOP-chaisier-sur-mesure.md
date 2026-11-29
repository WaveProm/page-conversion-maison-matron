# SSOP chaisier-sur-mesure

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Titre de la section du chaisier | la fiche de la page | le titre de la section « chaisier » | le champ `title` d'une source `chairmaker` de `ServicePage` | `title?: string`, « Profitez du dernier chaisier de Suisse » quand il manque | un titre propre à /sur-mesure écrit par une branche de code ; un titre de /sur-mesure rendu sur une autre page |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ServicePage` | `VisualSection` | la fiche, `title` optionnel sur la source `chairmaker` | la section du chaisier sous le titre de la fiche, ou celui d'avant | `src/app/_components/service_page.tsx` |
| /sur-mesure | `ServicePage` | aucun | la fiche, son chaisier titré « Vos chaises sur mesure, par le dernier chaisier de Suisse » | `src/app/sur-mesure/page.tsx` |

Edges : `ServicePage` dans /sur-mesure.

1. `ServicePage`
2. /sur-mesure

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | le texte commun de la section du chaisier | `title` remplace le titre par défaut de la section du chaisier |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
