# SSOP offre-fin-annee-bois

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Offre de fin d'année | la fiche de chaque page | le ruban au-dessus du hero et la section d'offre | les props `banner` et `offer` de `ServicePage` | quatre composants sans condition : `FabricsYearEndBanner`, `WoodYearEndBanner`, `FabricsYearEndOffer`, `WoodYearEndOffer`, sur un ruban et une section partagés | un ruban ou une section bois qui diverge de celui des tissus ailleurs que dans son offre |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `YearEndBanner`, `YearEndOffer`, privés | `OfferSection`, `OfferTitle`, `ServiceActions`, `ChristmasGreeting` | `children`, le texte de l'offre | le ruban rouge et or, la section au visuel voilé et au titre doré | `src/app/_components/year_end_offer.tsx` |
| les quatre composants exportés | `YearEndBanner`, `YearEndOffer` | aucun | le texte de chaque offre dans le ruban et la section partagés | `src/app/_components/year_end_offer.tsx` |
| les six fiches | les quatre composants | aucun | la fiche avec son ruban et son offre | `src/app/page.tsx`, `src/app/*/page.tsx` |

Edges : `YearEndBanner`, `YearEndOffer` → les quatre composants → les fiches.

1. `YearEndBanner`, `YearEndOffer`
2. `FabricsYearEndBanner`, `WoodYearEndBanner`, `FabricsYearEndOffer`, `WoodYearEndOffer`
3. les six fiches

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `year_end_offer.tsx` | le dessin de l'offre de fin d'année et le texte de chaque offre | quatre composants sans prop, un ruban et une section par offre |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
