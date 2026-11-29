# SSOP separateur-benefices

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Place du séparateur | l'appelant de `SectionSeparator` | le décalage vertical des cinq icônes | la prop `in_section` de `SectionSeparator` | `in_section?: boolean` : absent, il garde son décalage entre deux sections ; présent, il prend sa place dans la colonne du texte, sans décalage | un séparateur à l'intérieur d'une section qui chevauche l'avis ou la liste ; un HTML de `/` changé |
| Avis des bénéfices | la fiche de la page | la section des bénéfices, suivi du séparateur | `benefits.proof` de `ServicePage` | `proof?: ReactNode` ; le séparateur n'est rendu qu'avec lui | un séparateur sous le titre d'une page sans avis, /sur-mesure |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `SectionSeparator` | les deux icônes de la marque | `in_section?` | les cinq icônes, décalées entre deux sections ou à leur place dans une colonne | `src/app/_components/section_separator.tsx` |
| `ServicePage` | `SectionSeparator` | la fiche, inchangée | les bénéfices avec le séparateur entre l'avis et la liste | `src/app/_components/service_page.tsx` |

Edges : `SectionSeparator` dans `ServicePage`.

1. `SectionSeparator`
2. `ServicePage`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `SectionSeparator` | le dessin du séparateur et son décalage | `in_section` quand il se place dans la colonne d'une section |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
