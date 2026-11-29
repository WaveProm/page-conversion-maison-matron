# SSOP restauration-canape-chaisier-empiles

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Visuel du service de /restauration-meubles | la fiche de la page | `VisualSection` | la prop `visual` du bloc | `{ stacked: <LouisPhilippeSofa /> }` à la place de `{ side: <WalnutSecretary /> }` | un canapé en paysage serré dans le modèle côte à côte |
| Visuel du chaisier | la fiche, `sources` | `VisualSection` | le JSX de `ServicePage` | `{ stacked: source.visual }` à la place de `{ side: source.visual }` | une page de service dont le chaisier serait côte à côte quand une autre l'empile |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ServicePage` | `VisualSection` | la fiche, inchangée | la page, la section du chaisier dans le modèle empilé | `src/app/_components/service_page.tsx` |
| /restauration-meubles | `ServicePage`, `LouisPhilippeSofa` | aucun | la fiche, le canapé Louis-Philippe empilé à son service | `src/app/restauration-meubles/page.tsx` |

Edges : `ServicePage` et `LouisPhilippeSofa` dans /restauration-meubles.

1. `ServicePage`
2. /restauration-meubles

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | le modèle de la section du chaisier, le même sur toute page qui la montre | rien de plus : la fiche donne le visuel, le gabarit son modèle |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état | - | - | - |
