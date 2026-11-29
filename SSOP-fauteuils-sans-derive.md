# SSOP fauteuils-sans-derive

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Source du chaisier | la fiche de la page | la section du chaisier, modèle empilé | la prop `sources` de `ServicePage` | `{ kind: "chairmaker"; visual: ReactNode; title?: string }`, `visual` requis comme avant l'ajout 010 | une section du chaisier sans visuel, rendue autrement d'une page à l'autre |
| Visuel des bénéfices de /fauteuils | la fiche de /fauteuils | la section des bénéfices | `benefits.visual` | `VoltaireOrbitalMacro` seul, dans `PortraitVideo` | `FiveChairs` montré deux fois ou hors de la section du chaisier |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ServicePage` | `VisualSection` | la fiche, `visual` du chaisier requis | la section du chaisier toujours empilée | `src/app/_components/service_page.tsx` |
| /fauteuils | `ServicePage`, `PortraitVideo`, `VoltaireOrbitalMacro`, `FiveChairs` | aucun | la fiche, le Voltaire seul aux bénéfices, `FiveChairs` au chaisier | `src/app/fauteuils/page.tsx` |

Edges : `ServicePage` dans /fauteuils.

1. `ServicePage`
2. /fauteuils

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | le texte et le modèle commun de la section du chaisier | `visual` du chaisier est requis |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| lecture de la vidéo | `AutoplayVideo`, inchangé | lui seul | lui seul |
