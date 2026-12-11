# SSOP offre-fin-annee-tissus

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Bandeau de l'offre | la fiche de chaque page | au-dessus du hero, dans le flux de la page | la prop `banner` de `ServicePage`, requise | `FabricsYearEndBanner` ou `WoodBlackWeekBanner`, deux composants sans condition | un bandeau tissus de fin d'année et une section d'offre Black Week sur la même page, ou un bandeau qui choisirait son texte selon une prop |
| Section de l'offre | la fiche de chaque page | entre « L'atelier vient à vous » et les avis | la prop `offer` de `ServicePage`, requise, un élément | `FabricsYearEndOffer` ou `WoodBlackWeekOffer`, deux composants sans condition | un titre d'offre qui ne correspond pas à son visuel, ou le visuel de Noël recadré sous un titre |
| Visuel de Noël | `public/visuals/joyeux-noel-maison-matron.png`, 3000 x 1688, intact | la section d'offre tissus | l'import statique de `next/image` | `ChristmasGreeting`, l'image entière à son ratio | un recadrage du visuel, du texte posé sur lui |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `--color-festive`, `--color-gold` | aucun | aucun | le rouge du bandeau, l'or de son lettrage | `src/app/globals.css` |
| `ServiceActions` | `ExpertiseActions` | `tone` | les deux boutons et « Zéro engagement » | `src/app/_components/service_actions.tsx` |
| `ChristmasGreeting` | le PNG | aucun | la figure du visuel entier | `src/app/_components/visuals.tsx` |
| `FabricsYearEndBanner`, `FabricsYearEndOffer` | les deux couleurs, `ServiceActions`, `ChristmasGreeting`, `WideVisualSection`, `OfferTitle` | aucun | le bandeau rouge et or, la section titre, boutons, visuel | `src/app/_components/fabrics_year_end_offer.tsx` |
| `WoodBlackWeekBanner`, `WoodBlackWeekOffer` | `ServiceActions`, `OfferSection`, `OfferTitle`, `CurtainWrappedGifts` | aucun | le bandeau et la section bois au rendu inchangé | `src/app/_components/wood_black_week_offer.tsx` |
| `ServicePage` | `ServiceActions` | la fiche, `offer` devient un élément | les sections, l'offre à sa place | `src/app/_components/service_page.tsx` |
| les six fiches | `ServicePage`, les deux offres | aucun | la fiche avec son bandeau et son offre | `src/app/page.tsx`, `src/app/*/page.tsx` |
| la ligne de l'offre de `llms.txt` | aucun | aucun | le titre de l'offre tissus | `src/app/llms.txt/route.ts` |

Edges : couleurs, `ServiceActions`, `ChristmasGreeting` → offres ; `ServiceActions` → `ServicePage` ; offres, `ServicePage` → fiches.

1. `--color-festive`, `--color-gold`, `ServiceActions`, `ChristmasGreeting`, la ligne de `llms.txt`
2. `FabricsYearEndBanner`, `FabricsYearEndOffer`, `WoodBlackWeekBanner`, `WoodBlackWeekOffer`, `ServicePage`
3. les six fiches

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `fabrics_year_end_offer.tsx` | le texte, les couleurs et le visuel de l'offre tissus | deux composants sans prop |
| `wood_black_week_offer.tsx` | le texte et le visuel de l'offre bois | deux composants sans prop |
| `service_actions.tsx` | les boutons d'une page de service et leur détail | `tone`, paper sur fond sombre, secondary sur fond clair |
| `ServicePage` | l'ordre des sections | `banner` et `offer` sont requis |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
