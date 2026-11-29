# SSOP rideaux-footer-tissu

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Tissu aux arbres rouges | `public/visuals/tissu-arbres-rouge.jpg`, 2160 x 1440, inchangé | le fond du footer de /rideaux-sur-mesure | le `src` de `Image` par son chemin, `fill`, résolu par l'optimiseur | une image `fill` en `object-cover` dans le cadre du footer, 4:5 sous `md`, 3:2 dès `md` | un fond étiré hors du ratio de l'image, ou un cadre paysage sur mobile |
| Fond du footer | la page qui l'appelle | `Footer` | la prop `backdrop`, prouvée par le type checker | `backdrop?: ReactNode` | un footer des cinq autres pages qui change : sans `backdrop`, son HTML est celui d'avant |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `RedTreePrint` | `tissu-arbres-rouge.jpg` | aucun | le tissu, qui remplit son premier parent positionné | `src/app/_components/visuals.tsx` |
| `Footer` | `backdrop` | `{ backdrop?: ReactNode }` | le footer ; avec `backdrop`, un cadre 4:5 puis 3:2, le fond sous un voile noir comme le hero, le logo et les textes en blanc | `src/app/_components/footer.tsx` |
| `/rideaux-sur-mesure` | `RedTreePrint`, `Footer`, `CenteredSection` | aucun | la page ; « Le processus & la restitution » en `CenteredSection` comme sur /stores-sur-mesure, `RedTreePrint` dans le `backdrop` du footer | `src/app/rideaux-sur-mesure/page.tsx` |

Edges : `RedTreePrint` dans le `backdrop` de `Footer`, les deux dans `/rideaux-sur-mesure`.

1. `RedTreePrint`, `Footer`
2. `/rideaux-sur-mesure`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `Footer` dans `footer.tsx` | le pied de page, et l'habillage de son contenu quand une page lui donne un fond | `backdrop` est optionnel et remplit le footer ; sans lui, rien ne change |
| `RedTreePrint` dans `visuals.tsx` | le tissu, son chemin et son texte alternatif | rien : aucun prop, il remplit son premier parent positionné |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : trois composants serveur | - | - | - |

## Amendments

- Le voile du footer est à 60 % et non à 50 % comme le hero : le lien de 12 px y tombait à environ 4:1 sur le blanc du tissu.
