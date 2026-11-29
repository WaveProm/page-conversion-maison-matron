# SSOP confidentialite-crm-google-ads

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Texte de la politique de confidentialité | le code des modules GHL et gads, et les requêtes du Google tag en production | la page `/mlcp` | le JSX de `LegalNotice` | des paragraphes sous Données traitées, Finalités, Destinataires et Communication à l'étranger, GoHighLevel et Google Ads nommés, chacun avec ses données, sa finalité et son pays | une phrase sur un traitement que le code ne fait pas |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `LegalNotice` | aucun nouveau | aucun | la page, ses paragraphes de confidentialité complétés | `src/app/mlcp/page.tsx` |

Edges : aucun.

1. `LegalNotice`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `LegalNotice` | le texte des mentions légales et de la politique de confidentialité | rien de nouveau |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : un composant serveur | - | - | - |
