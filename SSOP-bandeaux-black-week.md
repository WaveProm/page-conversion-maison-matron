# SSOP bandeaux-black-week

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Bandeau Black Week | la fiche de chaque page | au-dessus du hero, dans le flux de la page | la prop `banner` de `ServicePage`, requise | `FabricsBlackWeekBanner` ou `WoodBlackWeekBanner`, deux composants sans condition | une page sans bandeau, ou un bandeau qui choisirait son texte selon une prop |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `--color-offer` | aucun | aucun | le vert du pourcentage | `src/app/globals.css` |
| `FabricsBlackWeekBanner`, `WoodBlackWeekBanner` | `--color-offer` | aucun | une ligne fond #000, texte blanc, pourcentage vert | `src/app/_components/black_week_banners.tsx` |
| `ServicePage` | aucun nouveau | la fiche, plus `banner` | le bandeau puis le hero | `src/app/_components/service_page.tsx` |
| les six fiches | `ServicePage`, les deux bandeaux | aucun | la fiche avec son bandeau | `src/app/page.tsx`, `src/app/*/page.tsx` |

Edges : `--color-offer` → bandeaux → fiches ; `ServicePage` → fiches.

1. `--color-offer`, `ServicePage`
2. `FabricsBlackWeekBanner`, `WoodBlackWeekBanner`
3. les six fiches

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `black_week_banners.tsx` | le dessin et le texte des bandeaux | deux composants sans prop |
| `ServicePage` | l'ordre des sections | `banner` est requis |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
