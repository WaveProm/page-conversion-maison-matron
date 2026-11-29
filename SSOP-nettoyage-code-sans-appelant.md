# SSOP nettoyage-code-sans-appelant

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Visuel d'une section empilée ou côte à côte | l'appelant, `VisualSection`, `HeritageSection` ou `/` | `WideVisualSection`, `SideVisualSection` | la prop `visual`, prouvée par le type checker | `visual: ReactNode`, requis | une section de ces deux modèles appelée sans visuel, que seul l'emplacement noir retiré savait rendre |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `WideVisualSection` | rien | `{ children: ReactNode; action?: ReactNode; visual: ReactNode }` | la section empilée, son visuel sous son texte | `src/app/_components/wide_visual_section.tsx` |
| `SideVisualSection` | rien | `{ children: ReactNode; action?: ReactNode; visual: ReactNode }` | la section côte à côte, son visuel à côté de son texte | `src/app/_components/side_visual_section.tsx` |
| `visuals.tsx` | les fichiers de `public/` encore appelés | aucun | chaque visuel appelé, une fois | `src/app/_components/visuals.tsx` |

Edges : aucun nouveau.

1. `WideVisualSection`, `SideVisualSection`, `visuals.tsx`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `WideVisualSection` et `SideVisualSection` | la mise en page d'une section avec son visuel | `visual` est requis ; une section sans visuel passe par `VisualSection` |
| `visuals.tsx` | chaque visuel du site, son fichier et son texte alternatif | rien : un visuel sans appelant n'y vit plus |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état | - | - | - |
