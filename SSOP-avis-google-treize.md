# SSOP avis-google-treize

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Les treize avis Google à 5 étoiles | la fiche Google de Maison Matron, relevée par l'humain le 2026-11-29 et consignée dans `avis-google.md` | la section des avis de `/` et des six pages de service | le JSX de `ReviewsSection`, où chaque avis est écrit une fois | treize `figure`, chacune une citation et le prénom et le nom de son auteur, dans l'ordre du relevé | une page dont les avis diffèrent de ceux d'une autre ; un avis qui parle de prix |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `ReviewsSection` | `Quote`, `Reviewer` | `{ children: ReactNode }`, le titre | la section des avis, ses treize avis sous son titre | `src/app/_components/reviews_section.tsx` |

Edges : aucun nouveau, `ReviewsSection` reste appelée par `/` et par `ServicePage`.

1. `ReviewsSection`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ReviewsSection` dans `reviews_section.tsx` | les avis montrés, leur ordre, leurs auteurs et leur mise en colonnes | rien d'autre que son titre en children |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : un composant serveur | - | - | - |
