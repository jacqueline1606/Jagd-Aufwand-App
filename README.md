# Einkaufszettel (V2)

Gemeinsame Einkaufszettel für iPhone und Android. **Ein Zettel = ein Geschäft**: Er entsteht mit der Auswahl des Geschäfts und heißt auch so.

- **Anmelden:** mit E-Mail und Passwort (Pflicht). Das Wildvorrat-Konto gilt auch hier.
- **Startseite:** alle Zettel, nach Geschäft sortiert, mit offenen Artikeln und nächster Fälligkeit.
- **Neuer Zettel:** Geschäft wählen (allgemein, bestimmter Laden oder eigener Name), Farbe, auf Wunsch gleich mit bekannten Personen teilen.
- **Teilen:** „Menü“ → Einladungscode für diesen oder für alle Zettel (6 Zeichen, 7 Tage gültig). Wer schon auf einem anderen Zettel ist, lässt sich direkt hinzufügen (nur durch den Ersteller des Zettels).
- **Symbole:** eigene Symbole je Art von Geschäft; bestimmte Läden bekommen ein Zeichen mit Anfangsbuchstaben.
- **Fälligkeit:** Optionales Datum je Artikel. 
- **Sortierung je Zettel:** „Nach Rubrik“ (Kühltheke, Backen, Getränke …) oder „Nach Fälligkeit“. Die Auswahl gilt je Zettel und Gerät. Die Rubrik erkennt die App am Artikelnamen (Stichwörter in `DEPTS` in `web/index.html`), sie lässt sich je Artikel ändern.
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
teams/{id}/entries/{id}  kind:'meta' (ID meta): store (Name des Geschäfts), color
                         kind:'item':  name, qty, due (JJJJ-MM-TT), dept (leer = automatisch), done, doneAt, doneBy, by, ts
                         kind:'store': nur in Zetteln bis 2.0.10, dazu item.store = ID (mehrere Geschäfte je Zettel)
teamInvites/{CODE}       kind:'einkauf', teamId, teamName, by, expires, more[{teamId, code}] (weitere Zettel)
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
