# SSOP visuel-noel-en-fond

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Visuel de Noël | `public/visuals/joyeux-noel-maison-matron.png`, intact | le fond plein cadre de la section d'offre tissus | l'import statique de `next/image` | `ChristmasGreeting`, en `fill` et `object-cover` | un texte illisible sur les parties claires du visuel |
| Titre de l'offre tissus | `FabricsYearEndOffer` | par-dessus le visuel | `OfferTitle` | le texte en `--color-gold`, comme le ruban | un titre d'une autre couleur que le ruban |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ChristmasGreeting` | le PNG | aucun | le visuel en fond plein cadre | `src/app/_components/visuals.tsx` |
| `FabricsYearEndOffer` | `ChristmasGreeting`, `OfferSection`, `OfferTitle`, `ServiceActions`, `--color-gold` | aucun | la section : visuel, voiles, titre doré, boutons | `src/app/_components/fabrics_year_end_offer.tsx` |

Edges : `ChristmasGreeting` → `FabricsYearEndOffer`.

1. `ChristmasGreeting`
2. `FabricsYearEndOffer`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `fabrics_year_end_offer.tsx` | le texte, les couleurs, le visuel et le voile de l'offre tissus | deux composants sans prop |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
