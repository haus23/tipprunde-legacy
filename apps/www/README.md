# @haus23/tipprunde-www

Öffentliche Website der Haus23 Tipprunde unter
[www.runde.tips](https://www.runde.tips): Tabelle, Tipps der Spieler und Tipps
zu den Spielen.

Die Website ist eine React-Anwendung mit TanStack Router und TanStack Query.
Alle Daten kommen von der API des Unterbaus. Eine Anmeldung gibt es nicht.

## Konfiguration

| Variable               | Bedeutung                                     |
| ---------------------- | --------------------------------------------- |
| `VITE_UNTERBAU_SERVER` | Adresse des Unterbaus                         |
| `VITE_DEVICE_METRICS`  | `on` baut die Meldung der Gerätedaten mit ein |

## Lokale Entwicklung

Im Wurzelverzeichnis des Repositorys, die Website läuft dann auf Port 5173:

```sh
pnpm www
```

## Deployment

Cloudflare Pages baut die Website bei jedem Push: `main` geht in Produktion,
jeder andere Branch bekommt eine Vorschau unter
`https://<branch>.tipprunde-www.pages.dev/`.

## Gerätedaten

Mit `VITE_DEVICE_METRICS=on` meldet die Seite einmal pro Sitzung die
Eigenschaften des Geräts an den Unterbau (`POST /api/metrics/device`):
Bildschirm- und Fenstergrößen, Eingabearten, Nutzereinstellungen, Anzeige,
Sprache und User-Agent. Eine zufällige ID im `localStorage` hält das Gerät
über Sitzungen hinweg fest.

Ohne die Variable enthält der Build keinen Tracking-Code. Ein- und
Ausschalten heißt also: Variable bei Cloudflare Pages ändern und neu bauen.
