# SSOP ancres-liens-annexes

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Ancre d'un lien annexe | `ServicePage` et `HeritageSection` | l'`id` du `h2` de la section, sur les six pages | le type `sitelink_anchor` de `src/lib/sitelink_anchor.ts` | `"services" \| "maison" \| "processus" \| "avis" \| "contact"`, prop optionnelle `id` de `SectionTitle` | une sixième ancre, ou une ancre mal orthographiée, qui compilerait |
| Ancre de `/canapes` | la fiche de `/canapes`, `process.anchor` | le `div` autour du processus | `ServicePage` | `"rembourrage"`, inchangée | `#rembourrage` qui disparaîtrait à côté de `#processus` |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `sitelink_anchor` | aucun | aucun | le type des cinq ancres | `src/lib/sitelink_anchor.ts` |
| `SectionTitle` | `sitelink_anchor` | `children`, `id?: sitelink_anchor` | le `h2`, son `id` quand il est donné | `src/app/_components/typography.tsx` |
| `HeritageSection` | `SectionTitle` | `action`, `proof`, inchangés | la section, son titre en `#maison` | `src/app/_components/heritage_section.tsx` |
| `ServicePage` | `SectionTitle`, `HeritageSection` | la fiche, inchangée | les titres en `#services`, `#processus`, `#avis` et `#contact` | `src/app/_components/service_page.tsx` |

Edges : `sitelink_anchor` → `SectionTitle` → `HeritageSection`, `ServicePage`.

1. `sitelink_anchor`
2. `SectionTitle`
3. `HeritageSection`
4. `ServicePage`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `sitelink_anchor` | la liste des ancres que visent les liens annexes Google Ads | les cinq noms |
| `SectionTitle` | le dessin d'un titre de section | `id` optionnel, une des cinq ancres |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : des composants serveur | - | - | - |
