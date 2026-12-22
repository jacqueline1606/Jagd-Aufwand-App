# Einkaufszettel (V2)

Gemeinsamer Einkaufszettel für iPhone und Android: Artikel eintragen, nach Geschäften sortieren, abhaken. Alle Mitglieder sehen Änderungen sofort.

- **Anmelden:** mit E-Mail und Passwort (Pflicht). Das Wildvorrat-Konto gilt auch hier.
- **Startseite:** Übersicht aller Zettel mit offenen Artikeln und nächster Fälligkeit. Antippen öffnet den Zettel. Ohne eigenen Namen (gespeichert als `Einkauf`) heißt er nach den Geschäften, für die etwas draufsteht.
- **Teilen:** Zettel öffnen → „Menü“ → „Einladungscode erstellen“. Der Code hat 6 Zeichen und gilt 7 Tage.
- **Farbe:** Jeder Zettel hat eine eigene, frei wählbare Farbe (gilt für alle Mitglieder). Der Rest der App ist schwarz/weiß/grau.
- **Geschäfte:** Allgemein vorbelegt (Lebensmittel, Drogerie, Baumarkt …), mit Symbol je Rubrik; bestimmte Läden (REWE, dm …) bekommen ein Zeichen mit Anfangsbuchstaben. Umbenennbar, Reihenfolge änderbar. Oben lässt sich auf ein Geschäft filtern.
- **Fälligkeit:** Optionales Datum je Artikel. 
- **Sortierung je Zettel:** „Nach Rubrik“ (Geschäft → Kühltheke, Backen, Getränke …) oder „Nach Fälligkeit“. Die Auswahl gilt je Zettel und Gerät. Die Rubrik erkennt die App am Artikelnamen (Stichwörter in `DEPTS` in `web/index.html`), sie lässt sich je Artikel ändern.
- **Abhaken:** Abgehaktes rutscht nach unten und lässt sich gesammelt entfernen (mit „Rückgängig“).
- **Offline-Betrieb:** Änderungen ohne Empfang werden später übertragen.

## iPhone (Web-App)

**https://jacqueline1606.github.io/Jagd-Aufwand-App/** in Safari öffnen → Teilen → „Zum Home-Bildschirm“.

## Android (APK)

Bei jedem Push auf `main` baut GitHub Actions eine neue APK: **Releases** → neueste Version → `Einkaufszettel-2.0.X.apk`. Auf dem Handy öffnen und „Installation aus unbekannten Quellen“ erlauben. Neue Versionen installieren sich über die alte.

## Firebase

Projekt `vorratskammer-5f669` (gemeinsam mit Wildvorrat). Der Einkaufszettel nutzt die Team-Regeln aus Jagdaufwand V1. Meldet die App „Firebase verweigert den Zugriff“, den kompletten Inhalt von `firestore.rules` in der [Firebase-Konsole](https://console.firebase.google.com/project/vorratskammer-5f669/firestore/rules) einfügen und veröffentlichen.

```
teams/{id}               kind:'einkauf', name, owner, members[], memberNames{uid: Name}, created
teams/{id}/entries/{id}  kind:'store': name, pos
                         kind:'meta' (ID meta): color
                         kind:'item':  name, qty, store, due (JJJJ-MM-TT), dept (leer = automatisch), done, doneAt, doneBy, by, ts
teamInvites/{CODE}       kind:'einkauf', teamId, teamName, by, expires
```

## Aufbau

| Pfad | Inhalt |
|---|---|
| `web/index.html` | Die App (HTML/JS) |
| `web/sw.js` | Offline-Zwischenspeicher der Web-App |
| `web/fb/` | Firebase-SDK, wird beim Build geladen (nicht im Repo) |
| `app/` | Android-Hülle (WebView) |
| `.github/workflows/` | APK-Build und Veröffentlichung der Web-App |

Signiert wird mit dem festen Debug-Schlüssel `app/debug.keystore`. Für den Play Store wäre ein eigener, geheimer Schlüssel nötig.

## Vorgänger

- Jagdaufwand: Branch `jagdaufwand-v1`
- Wachtelstall: Branch `wachtelstall`
