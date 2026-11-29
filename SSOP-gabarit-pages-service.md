# SSOP gabarit-pages-service

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Fiche d'une page de service | le `page.tsx` de la page, qui recopie sa colonne de l'artefact validé | `ServicePage` | les props de `ServicePage`, prouvées par le type checker | `{ path, advice, hero, desire, benefits, services, sourcing, process, offer }`, des mots, des visuels et une offre, aucun texte commun | une page de service qui écrit son propre ordre de sections ou sa propre phrase commune |
| Chemin de la page | la fiche | `ServicesSection`, `BookingSection` | la prop `path` | `service_page_path`, les six chemins de `service_path` sans `/` | une fiche qui se donne le chemin de `/`, dont le formulaire est `luxe` |
| Bloc du service | la fiche, `services` | une section par bloc, dans l'ordre | la prop `services` | `service_block[]` : `{ anchor?, visual?, title, proof?, artisans, work }` | une page à deux blocs, /canapes, écrite par une branche de code |
| Visuel placé | la fiche ou `FabricsSection` | `VisualSection` | la prop `visual` | `{ stacked: ReactNode; side?: never } \| { side: ReactNode; stacked?: never }`, absent quand le visuel est à trouver | un visuel sans modèle, ou dans les deux modèles à la fois ; un emplacement noir quand le visuel manque |
| Tissus ou chaisier | la fiche, `sourcing` | `FabricsSection` ou la section du chaisier | la prop `sourcing` | `{ kind: "fabrics"; visual?: ReactNode } \| { kind: "chairmaker"; visual: ReactNode }` | une page qui montre les deux, ou aucune |
| Verbatim | le JSX du gabarit pour les verbatims communs, la fiche pour ceux d'une page | sous la phrase qu'il prouve | les props de `Verbatim`, `by` et `children` | `* « texte » - Prénom, client Maison Matron`, écrit une fois | un verbatim d'un autre format, ou sans prénom |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `service_page_path`, `form_id` | `service_path` | `(path: service_page_path)` | l'identifiant du formulaire de la page, son chemin sans la barre | `src/lib/service_path.ts` |
| `capitalized` | rien | `(text: string)` | le texte, sa première lettre en majuscule | `src/lib/utils.ts` |
| `Verbatim`, `Proof` | rien | `{ by: string; children: ReactNode }` | le verbatim au format de la maison, nu pour le cadre du hero, en paragraphe ailleurs | `src/app/_components/verbatim.tsx` |
| `VisualSection`, `placed_visual` | `CenteredSection`, `SideVisualSection`, `WideVisualSection` | `{ visual?: placed_visual; action: ReactNode; children: ReactNode }` | la section dans le modèle de son visuel : empilé, côte à côte, ou centré sans visuel | `src/app/_components/visual_section.tsx` |
| `HeritageSection` | `SideVisualSection` | `{ action: ReactNode; proof?: ReactNode }` | la section d'autorité, sa preuve sous son titre quand elle en reçoit une | `src/app/_components/heritage_section.tsx` |
| `FabricsSection` | `VisualSection` | `{ visual?: ReactNode; action: ReactNode; children: ReactNode }` | la section des tissus, centrée quand son visuel manque | `src/app/_components/fabrics_section.tsx` |
| `ServicePage` | tout ce qui précède, `Hero`, `OfferSection`, `ReviewsSection`, `BookingSection`, `ServicesSection`, `Footer`, `ExpertiseActions`, `RedTreePrint`, `CurtainWrappedGifts` | la fiche | la page de service entière, du hero au footer | `src/app/_components/service_page.tsx` |
| les six pages | `ServicePage`, leurs visuels, `Proof`, `landing_metadata` | aucun | les métadonnées inchangées et l'appel au gabarit avec la fiche | `src/app/{rideaux-sur-mesure,stores-sur-mesure,canapes,fauteuils,sur-mesure,restauration-meubles}/page.tsx` |

Edges : `form_id`, `capitalized`, `Verbatim`, `Proof`, `VisualSection`, `HeritageSection` et `FabricsSection` dans `ServicePage` ; `VisualSection` dans `FabricsSection` ; `ServicePage` et `Proof` dans les six pages.

1. `service_page_path` et `form_id`, `capitalized`, `Verbatim` et `Proof`, `VisualSection`, `HeritageSection`
2. `FabricsSection`
3. `ServicePage`
4. les six pages

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` dans `service_page.tsx` | l'ordre des sections d'une page de service, son texte commun, ses verbatims communs, ses séparateurs et ses boutons | la fiche : les mots, les visuels et l'offre de la page ; `anchor`, `proof` et `duration` sont optionnels |
| `VisualSection` dans `visual_section.tsx` | le modèle qu'une section prend selon son visuel, et ce qu'elle devient quand le visuel manque | `visual` nomme son modèle, `stacked` ou `side` ; absent, la section est centrée |
| `Verbatim` et `Proof` dans `verbatim.tsx` | le format d'un verbatim client et son habillage sous une phrase | `by` est le prénom, `children` le texte sans guillemets |
| `form_id` dans `service_path.ts` | le lien entre le chemin d'une page de service et l'identifiant de son formulaire, lu par le mail et WhatsApp | rien d'autre que le chemin |
| `HeritageSection` dans `heritage_section.tsx` | la section d'autorité, commune à `/` et aux pages de service | `proof` est optionnel ; sans lui, le HTML de `/` est celui d'avant |
| `FabricsSection` dans `fabrics_section.tsx` | la section des tissus et ses neuf maisons | `visual` est optionnel ; avec lui, le HTML de `/` est celui d'avant |

`capitalized` ne confine aucun changement : il vit dans `utils.ts`, à côté de `cn`, sans module à lui.

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur et deux fonctions pures | - | - | - |

## Amendments

- `hero.visual` est optionnel : /restauration-meubles n'a pas encore le visuel de son hero.
- `FabricsSection` sans visuel tient ses neuf logos dans un bloc de 560 px dès `lg` : dans le modèle centré, la grille prenait toute la largeur de la colonne une fois ses images chargées.
- `Verbatim` écrit son astérisque `{"*"}` : une ligne de JSX qui commence par `*` fait échouer `check:comments`.
