# SSOP formulaire-page-provenance

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Page de provenance, au rendu | le `path` de la fiche de la page | un champ caché `source_page` du formulaire | `page_name_of(path)` de `gads/origin_rule.ts`, dans `ServicePage` | le nom de la page : `accueil` pour `/`, le chemin sans barre ailleurs | un nom de formulaire, `luxe` ou autre, distinct du nom de la page ; un formulaire différent d'une page à l'autre |
| Page de provenance, à l'envoi | le champ `source_page` du `FormData` soumis, posé par le serveur et tenu à jour par le script gads | GHL, le WhatsApp et la copie par mail | `source_page_of` de `src/app/_lib/source_page.ts`, dans `submit_lead` | un des six noms de page connus, sinon `inconnue`, réécrit dans `source_page` du `FormData` | deux canaux qui nomment la même demande autrement ; une demande refusée pour son nom de page |
| Formulaire | `BookingSection` | `LeadSheet`, `LeadForm` | les props | le même formulaire sur toutes les pages, sans `form_id` ni `id` propre à la page, `submit_lead` non lié | une page qui déclare son propre formulaire |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `service_paths` | aucun | aucun | la liste des six chemins, d'où `service_path` | `src/lib/service_path.ts` |
| `source_page_of` | `service_paths`, `page_name_of`, `page_key` | `form_data: FormData` | le nom de page connu, ou `inconnue` | `src/app/_lib/source_page.ts` |
| `LeadForm`, `LeadSheet`, `BookingSection` | `submit_lead` | sans `form_id` ; `BookingSection` prend `source_page` | le formulaire unique, son champ caché `source_page` | `src/app/_components/{lead_form,lead_sheet,booking_section}.tsx` |
| `submit_lead` | `source_page_of`, les quatre modules | `form_data` seul | le même parcours, la page passée au WhatsApp et au mail à la place de `form_id` | `src/app/actions.ts` |
| `ServicePage` | `BookingSection`, `page_name_of` | inchangés | la réservation, la page nommée dans le formulaire | `src/app/_components/service_page.tsx` |

Edges : `service_paths` dans `source_page_of` ; `source_page_of` dans `submit_lead` ; `submit_lead` dans `LeadForm` ; `BookingSection` dans `ServicePage`.

1. `service_paths`
2. `source_page_of`
3. `submit_lead`
4. `LeadForm`, `LeadSheet`, `BookingSection`
5. `ServicePage`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `source_page_of` | quelles pages une demande peut nommer, et le nom d'une page inconnue | il lit `source_page` du `FormData` et rend toujours un nom |
| `submit_lead` | l'ordre des envois et ce que chaque module reçoit | il prend le `FormData` seul |
| `BookingSection` | le formulaire de réservation, ses champs et sa page | `source_page`, le nom de la page |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| page de provenance d'une demande | le champ `source_page` du formulaire | `submit_lead`, puis GHL, le WhatsApp et le mail | le serveur au rendu, le script gads à l'identique, `submit_lead` qui le réécrit en nom connu |
