# SSOP page-racine-tapissier

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Chemin de la page | la fiche de la page | le formulaire, les cartes, la réservation | la prop `path` de `ServicePage` | `service_path`, `/` compris | une page de service qui ne peut pas être `/` |
| Nom du formulaire | `form_id(path)` | l'`id` du formulaire, le message WhatsApp et la copie par mail | `form_id` de `service_path.ts` | `luxe` pour `/`, le chemin sans sa barre ailleurs | un formulaire de `/` sans nom ; un nom de page changé pour les canaux de la cliente |
| Choix du projet | la fiche de la page | les cartes des services, sous le hero ou en bas de page | `asks_project` de `ServicePage` | `asks_project?: boolean` : vrai, les cartes viennent sous le hero sous « Quel est votre projet ? » et le bloc du bas n'est pas rendu ; absent, le bloc du bas « Découvrez nos autres services » comme avant | les cartes rendues deux fois sur une page ; un cas particulier écrit pour `/` dans le gabarit |
| Titre des cartes | `ServicePage` | le titre de `ServicesSection` | `children` de `ServicesSection` | le titre en children, comme `FabricsSection` | un titre écrit dans `ServicesSection` qui ne vaut que pour une place |
| Champs du hero et du service sans lecteur | les fiches | aucune | `hero.piece`, `hero.material`, `services` | optionnels | une fiche nouvelle forcée d'écrire un texte qui ne s'affiche pas |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `form_id` | aucun | `path: service_path` | le nom du formulaire | `src/lib/service_path.ts` |
| `ServicesSection` | `ProgressiveBlur` | `current`, `children` | les cartes sous le titre reçu | `src/app/_components/services_section.tsx` |
| `ServicePage` | `form_id`, `ServicesSection` | la fiche, `path: service_path`, `asks_project?` | la page, les cartes sous le hero ou en bas | `src/app/_components/service_page.tsx` |
| `/` | `ServicePage`, `MaisonMatronHero`, `ClubArmchair`, `FiveChairs` | aucun | ses métadonnées et sa fiche | `src/app/page.tsx` |

Edges : `form_id` et `ServicesSection` dans `ServicePage` ; `ServicePage` dans `/`.

1. `form_id`, `ServicesSection`
2. `ServicePage`
3. `/`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `form_id` | le nom par lequel la cliente reconnaît la page d'une demande | `/` reste `luxe` |
| `ServicesSection` | les cartes, leurs miniatures et leur ordre | `current` retire la carte de la page ; le titre vient en children |
| `ServicePage` | l'ordre des sections et leur texte commun | `asks_project` place les cartes sous le hero |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
