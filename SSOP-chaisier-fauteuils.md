# SSOP chaisier-fauteuils

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Source du chaisier | la fiche de la page | la section « Profitez du dernier chaisier de Suisse » | la prop `sources` de `ServicePage` | `{ kind: "chairmaker"; visual?: ReactNode }` : avec un visuel, le modèle empilé ; sans, le modèle centré | un fond noir à la place d'un visuel absent ; /fauteuils sans chaisier |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ServicePage` | `VisualSection` | la fiche, `visual` du chaisier optionnel | la section du chaisier, empilée ou centrée | `src/app/_components/service_page.tsx` |
| /fauteuils | `ServicePage` | aucun | la fiche, le chaisier sans visuel puis les tissus | `src/app/fauteuils/page.tsx` |

Edges : `ServicePage` dans /fauteuils.

1. `ServicePage`
2. /fauteuils

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | le texte commun de la section du chaisier | `visual` du chaisier est optionnel ; sans lui, la section est centrée |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
