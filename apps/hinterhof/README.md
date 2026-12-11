# @haus23/tipprunde-hinterhof

Admin-Website der Haus23 Tipprunde. Im Hinterhof werden Turniere, Spiele,
Tipps, Ergebnisse und Stammdaten gepflegt. Die App läuft unter
[hinterhof.runde.tips](https://hinterhof.runde.tips).

Der Hinterhof ist eine React-Anwendung. Die Anmeldung läuft über Firebase
Authentication, die Daten liest und schreibt er direkt in Firestore. Nach
Änderungen weist er den Unterbau an, die betroffenen Cache-Einträge zu
verwerfen.

Unter „Auswertung → Geräte“ zeigt er, womit die Website besucht wird. Was dabei
erfasst wird, steht in der [README der Website](../www/README.md).

## Konfiguration

| Variable              | Bedeutung                                   |
| --------------------- | ------------------------------------------- |
| `VITE_FB_*`           | Zugang zum Firebase-Projekt                 |
| `VITE_H23_API_SERVER` | Adresse des Unterbaus für die Cache-Befehle |

Die vollständige Liste steht in `.env.dist`.

## Lokale Entwicklung

Im Wurzelverzeichnis des Repositorys:

```sh
pnpm hinterhof
```

## Deployment

Cloudflare Pages baut die App bei jedem Push: `main` geht in Produktion, jeder
andere Branch bekommt eine Vorschau unter
`https://<branch>.tipprunde-hinterhof.pages.dev/`.
