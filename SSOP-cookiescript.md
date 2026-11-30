# SSOP cookiescript

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Script de consentement CookieScript | `RootLayout` | le `<head>` de chaque page | `next/script` en `beforeInteractive` | `https://cdn.cookie-script.com/s/1c8b0ba693dd55c92603c66cee1c530e.js`, chargé avant tout code de Next | un Google tag ou un script de mesure qui s'exécuterait avant le bandeau de consentement |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `RootLayout` | aucun nouveau | `children`, inchangé | le document, le script CookieScript en tête | `src/app/layout.tsx` |

Edges : aucun.

1. `RootLayout`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `RootLayout` | le document commun aux pages | rien de nouveau |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| consentement du visiteur | CookieScript, dans le navigateur | CookieScript | CookieScript |
