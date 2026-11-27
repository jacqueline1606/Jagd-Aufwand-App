# Jagdaufwand – Stunden im Team erfassen

App für Jagdgemeinschaften und Reviere: Jeder trägt seine Zeit für Jagd, Hege und Jagdausübung ein, alle sehen dieselbe Auswertung.

**Tätigkeiten:** Ansitz · Pirsch · Andere Jagdart · Hege / Revierarbeit · Kitzrettung · Beizjagd / Vergrämung

- **Erfassen:** Tätigkeit, eine oder mehrere Personen (z. B. alle Helfer einer Kitzrettung auf einmal), Datum, Stunden. Mit Von–Bis rechnet die App die Stunden selbst aus, auch über Mitternacht. Eine Notiz (Revierteil, Kanzel) ist möglich.
- **Auswertung:** Gefiltert nach **Jagdjahr (1.4.–31.3.)**, Monat und Person oder für das ganze Team:
  - Kennzahlen: Stunden, aktive Tage, Einträge
  - Tortendiagramme nach Tätigkeit und nach Person
  - Tabellen nach Monat (April bis März), nach Jagdjahr und nach Person mit Aufteilung nach Tätigkeit
  - CSV-Export für Excel
- **Einträge:** Liste zum Bearbeiten und Löschen.
- **Team:** Mitglieder mit App, Helfer ohne App, Einladungscode, mehrere Teams/Reviere.

## APK herunterladen (Android)

Bei jedem Push auf `main` baut GitHub Actions automatisch eine neue APK:

- **Releases** (rechte Seitenleiste im Repo) → neueste Version → `Jagdaufwand-1.0.X.apk`
- oder **Actions** → „APK bauen“ → letzter Lauf → Artefakt

Auf dem Handy die APK öffnen und „Installation aus unbekannten Quellen“ erlauben. Neue Versionen installieren sich über die alte, die Daten bleiben erhalten.

## iPhone (Web-App)

Die App läuft auf dem iPhone als Web-App aus `web/`, veröffentlicht über GitHub Pages:
**https://jacqueline1606.github.io/Jagd-Aufwand-App/**

1. Adresse in **Safari** öffnen
2. Teilen-Symbol → **„Zum Home-Bildschirm“**
3. App über das neue Symbol starten

Nach dem ersten Öffnen funktioniert die App auch ohne Empfang im Revier und gleicht später ab.

> Einmalig nötig: Im Repo unter **Settings → Pages → Source** „**GitHub Actions**“ auswählen. Danach den Workflow „Web-App veröffentlichen“ einmal neu starten (Actions → Workflow → „Run workflow“).

## Team & Firebase

Die Daten liegen in **demselben Firebase-Projekt wie Wildvorrat** (`vorratskammer-5f669`, Frankfurt). Damit gilt **dasselbe Konto** (E-Mail + Passwort) für beide Apps.

- **Team anlegen:** Reiter „Team“ → Name eingeben → „Team anlegen“. Wer das Team anlegt, leitet es.
- **Einladen:** „Einladungscode erstellen“. Der 6-stellige Code ist 7 Tage gültig.
- **Beitreten:** App installieren, anmelden, Reiter „Team“ → „Mit Code beitreten“.
- **Rechte:**
  - Alle Mitglieder sehen und ändern alle Einträge des Teams.
  - Die Leitung kann Mitglieder entfernen und das Team löschen.
  - Jedes Mitglied kann selbst austreten.
- **Helfer ohne App:** Für sie trägt jemand aus dem Team ein. Sie erscheinen ganz normal in der Auswertung.
- **Ohne Konto:** Die Einträge bleiben nur auf dem Gerät. Nach der Anmeldung lassen sie sich mit einem Tipp ins Team übernehmen.

### Firestore-Regeln (einmalig)

`firestore.rules` enthält die **bisherigen Wildvorrat-Regeln plus die neuen Team-Regeln**. Den kompletten Inhalt in der [Firebase-Konsole](https://console.firebase.google.com/project/vorratskammer-5f669/firestore/rules) unter Firestore → Regeln einfügen und „Veröffentlichen“ drücken. Solange das nicht passiert ist, meldet die App beim Anlegen eines Teams „Keine Berechtigung“.

Unter Authentication → Settings → Autorisierte Domains muss `jacqueline1606.github.io` stehen. Das ist durch Wildvorrat schon erledigt.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `web/index.html` | Die eigentliche App (HTML/JS) |
| `web/sw.js` | Offline-Zwischenspeicher für die Web-App |
| `web/fb/` | Firebase-SDK, wird beim Build automatisch geladen (nicht im Repo) |
| `firestore.rules` | Zugriffsregeln (Wildvorrat + Jagdaufwand) |
| `app/` | Android-Hülle (WebView), lädt `web/` als App-Inhalt |
| `.github/workflows/build-apk.yml` | Baut die APK und erstellt ein Release |
| `.github/workflows/pages.yml` | Veröffentlicht `web/` auf GitHub Pages |

Änderungen an der App macht man in `web/index.html`. Nach dem Push entstehen automatisch eine neue APK und eine neue Web-Version.

## Datenmodell (Firestore)

```
teams/{teamId}            name, owner, members[], memberNames{uid: Name}, guests[{id, name}], created
teams/{teamId}/entries/{id}  person, pname, date (JJJJ-MM-TT), type, hours, from, to, note, by, ts
teamInvites/{CODE}        teamId, teamName, by, expires
```

`type` ist einer von: `ansitz`, `pirsch`, `andere`, `hege`, `kitz`, `beiz`.

## Hinweis zur Signatur

Die APK wird mit einem festen Debug-Schlüssel (`app/debug.keystore`, Passwort `android`) signiert, damit Updates ohne Deinstallation möglich sind. Für den Play Store wäre ein eigener, geheimer Schlüssel nötig.
