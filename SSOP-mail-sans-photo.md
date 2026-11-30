# SSOP mail-sans-photo

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| Texte du mail de confirmation | `mail/confirmation-email.html` et `mail/confirmation-email.txt` | la boîte du visiteur, par `send_confirmation` | les deux gabarits, lus par `src/lib/mail/confirmation_body.ts` | les mêmes paragraphes, sans celui qui invite à joindre une photo | un mail qui demande encore une photo |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| les deux gabarits | aucun nouveau | aucun | le mail sans la phrase de la photo | `mail/confirmation-email.html`, `mail/confirmation-email.txt` |

Edges : aucun.

1. les deux gabarits

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| les gabarits du mail | le texte du mail de confirmation | rien de nouveau : les mêmes variables |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| aucun état : deux fichiers de texte | - | - | - |
