# SSOP cuirs-et-tissus

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Ce dont la page offre des milliers | la fiche de la page | le titre de la section des tissus, « Profitez de milliers de … » | le champ `materials` d'une source `fabrics` de `ServicePage` | `materials?: string`, « tissus » quand il manque | une page qui réécrit le titre entier ; un mot de /canapes rendu sur une autre page |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ServicePage` | `FabricsSection` | la fiche, `materials` optionnel sur la source `fabrics` | le titre de la section des tissus avec le mot de la fiche, ou « tissus » | `src/app/_components/service_page.tsx` |
| /canapes | `ServicePage` | aucun | la fiche, sa source `fabrics` portant « cuirs et de tissus » | `src/app/canapes/page.tsx` |

Edges : `ServicePage` dans /canapes.

1. `ServicePage`
2. /canapes

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | le texte commun de la section des tissus | `materials` complète « Profitez de milliers de », « tissus » par défaut |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
