# SSOP retrait-ancres

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Titre de section | `ServicePage` et `HeritageSection` | le `h2` des six pages | les props de `SectionTitle` | `children` seul, sans `id` | une ancre de lien annexe qui resterait sur une page |
| Processus d'une fiche | la fiche de chaque page | `ServicePage` | le type `service_page_props` | `process` sans `anchor` | `#rembourrage` sur `/canapes` |
| Cible des boutons | `BookingSection` | la section du formulaire | `LeadSheet` | `id="booking"`, inchangé | un bouton « Votre expertise offerte » qui ne mènerait plus au formulaire |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `SectionTitle` | aucun | `children` | le `h2` | `src/app/_components/typography.tsx` |
| `HeritageSection` | `SectionTitle` | `action`, `proof`, inchangés | la section, son titre sans `id` | `src/app/_components/heritage_section.tsx` |
| `ServicePage` | `SectionTitle`, `HeritageSection` | la fiche, `process` sans `anchor` | les sections, leurs titres sans `id`, le processus sans `div` d'ancre | `src/app/_components/service_page.tsx` |
| la fiche de `/canapes` | `ServicePage` | aucun | la fiche sans `anchor` | `src/app/canapes/page.tsx` |

Edges : `SectionTitle` → `HeritageSection`, `ServicePage` → fiche de `/canapes`. `sitelink_anchor` quitte le graphe, sans appelant.

1. `SectionTitle`
2. `HeritageSection`
3. `ServicePage`
4. la fiche de `/canapes`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `SectionTitle` | le dessin d'un titre de section | `children` seul |
| `ServicePage` | l'ordre et le texte des sections des six pages | `process` ne prend plus `anchor` |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
