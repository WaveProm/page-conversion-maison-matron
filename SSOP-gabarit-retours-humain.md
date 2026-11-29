# SSOP gabarit-retours-humain

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Fiche d'une page de service | le `page.tsx` de la page | `ServicePage` | les props de `ServicePage` | la fiche d'avant sans `advice` : le détail des boutons est le même sur toutes les pages | une page qui écrit son propre détail sous les boutons |
| Auteur d'un verbatim | le JSX du gabarit ou la fiche | `Verbatim` | les props `by` et `customer` | `customer?: "client" \| "cliente"`, « client » par défaut | un troisième mot, ou un verbatim sans qualité de client |
| Ton des logos de tissus | `FabricsSection` | `FabricHouses` | la prop `on_band` de `FabricsSection` | `on_band?: boolean` : logos blancs sur une bande `secondary` pleine largeur, ou logos encre sur la page | des logos encre sur la bande sombre, ou blancs sur la page |
| Marge latérale du texte | `globals.css`, que le gabarit surcharge sous `md` | `copy-inset`, `SideVisualSection`, `Caption` | les propriétés `--copy-margin` et `--copy-padding` | 15 px et 20 px par défaut, 0 et 0.75rem sous `md` dans une page de service | un bloc de texte du gabarit qui garde 35 px quand les autres passent à 0.75rem ; `/` qui change |
| Chemin d'une page de service | `service_path.ts` | `landing_metadata`, `ServicesSection`, `ServicePage` | le type `service_path` | les chemins des pages servies, sans `/stores-sur-mesure` | une carte ou une fiche vers une page que le site ne sert plus |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `service_path` | rien | aucun | les six chemins servis | `src/lib/service_path.ts` |
| `--copy-margin`, `--copy-padding`, `copy-inset` | rien | aucun | la marge latérale du texte, surchargeable | `src/app/globals.css` |
| `Verbatim`, `Proof` | rien | `{ by: string; customer?: "client" \| "cliente"; children: ReactNode }` | « texte » - Prénom, client ou cliente Maison Matron, sans astérisque | `src/app/_components/verbatim.tsx` |
| `LogoGrid` | rien | `{ children: ReactNode; className?: string }` | la grille des logos | `src/app/_components/logo_grid.tsx` |
| `SideVisualSection`, `Caption` | `--copy-margin`, `--copy-padding` | inchangés | inchangés, leur marge lue dans les deux propriétés | `side_visual_section.tsx`, `typography.tsx` |
| `ServicesSection` | `service_path` | `{ current: service_path }` | les cartes des autres services, leur titre seul | `src/app/_components/services_section.tsx` |
| `FabricsSection` | `LogoGrid`, `VisualSection` | `{ visual?: ReactNode; action: ReactNode; on_band?: boolean; children: ReactNode }` | la section des tissus ; avec `on_band`, ses logos en blanc sur une bande `secondary` de la largeur de l'écran | `src/app/_components/fabrics_section.tsx` |
| `ServicePage` | tout ce qui précède | la fiche | la page de service, avec le nouveau processus, le désir, « Zéro engagement » et la marge mobile | `src/app/_components/service_page.tsx` |
| les cinq pages | `ServicePage` | aucun | la fiche sans `advice`, « cliente » sur les verbatims de Hans et d'Isabelle | `src/app/{rideaux-sur-mesure,canapes,fauteuils,sur-mesure,restauration-meubles}/page.tsx` |
| `/stores-sur-mesure` | rien | aucun | plus de route : `page.tsx` devient `page.tsx.bak` | `src/app/stores-sur-mesure/page.tsx.bak` |

Edges : `service_path` dans `ServicesSection` et `ServicePage` ; les deux propriétés dans `copy-inset`, `SideVisualSection`, `Caption` et `ServicePage` ; `LogoGrid` dans `FabricsSection` ; `Verbatim`, `FabricsSection` et `ServicesSection` dans `ServicePage` ; `ServicePage` dans les cinq pages.

1. `service_path`, les deux propriétés et `copy-inset`, `Verbatim` et `Proof`, `LogoGrid`
2. `SideVisualSection` et `Caption`, `ServicesSection`, `FabricsSection`
3. `ServicePage`
4. les cinq pages, `/stores-sur-mesure`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `ServicePage` | l'ordre, le texte commun, les verbatims communs, le détail des boutons et la marge mobile d'une page de service | la fiche, sans `advice` |
| `Verbatim` et `Proof` | le format d'un verbatim et le mot qui qualifie son auteur | `customer` vaut « cliente » quand l'avis s'écrit au féminin |
| `FabricsSection` | la section des tissus, ses neuf maisons, leur ton et leur bande | `on_band` pose les logos sur la bande sombre pleine largeur ; sans lui, le rendu de `/` est celui d'avant |
| `copy-inset` et ses deux propriétés | la marge latérale de tout bloc de texte | une page la change en posant les deux propriétés sur son `main` |
| `ServicesSection` | les services listés et ce qu'une carte montre | rien d'autre que la page courante |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
