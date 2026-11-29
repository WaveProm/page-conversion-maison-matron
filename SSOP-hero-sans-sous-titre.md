# SSOP hero-sans-sous-titre

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Ligne sous le h1 du hero | `hero.piece` et `hero.material` de la fiche | aucune : n'est plus rendue | la prop `hero` de `ServicePage`, ces deux champs jamais lus | `{ visual?; artisan; title; piece; material }`, inchangée | une page de service qui rend encore la ligne ; le hero de `/` modifié |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ServicePage` | `Hero`, sans `HeroLead` | la fiche, inchangée | le hero : surtitre, h1, chiffres, avis et boutons | `src/app/_components/service_page.tsx` |

Edges : aucun nouveau.

1. `ServicePage`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | le texte commun du hero | `hero.piece` et `hero.material` ne sont plus rendus |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
