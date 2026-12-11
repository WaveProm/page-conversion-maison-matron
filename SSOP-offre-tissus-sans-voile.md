# SSOP offre-tissus-sans-voile

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Fond de la section d'offre | chaque offre | le fond plein cadre de `OfferSection` | la prop `backdrop` de `OfferSection`, requise | un élément qui porte son propre voile, ou aucun | un voile imposé à un fond qui n'en veut pas |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `OfferSection` | aucun | `backdrop`, `action`, `children` | la section, le fond sans voile imposé | `src/app/_components/offer_section.tsx` |
| `WoodBlackWeekOffer` | `OfferSection`, `CurtainWrappedGifts` | aucun | les cadeaux sous leur voile à 40 %, rendu inchangé | `src/app/_components/wood_black_week_offer.tsx` |
| `FabricsYearEndOffer` | `OfferSection`, `ChristmasGreeting` | aucun | le visuel de Noël à pleine couleur | `src/app/_components/fabrics_year_end_offer.tsx` |

Edges : `OfferSection` → les deux offres.

1. `OfferSection`
2. `WoodBlackWeekOffer`, `FabricsYearEndOffer`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `offer_section.tsx` | la mise en page de la section d'offre | `backdrop` remplit la section, son voile est au caller |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
