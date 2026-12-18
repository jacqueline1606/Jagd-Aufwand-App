# Wachtelstall – Wachtelgenetik & Zucht

Zuchtplaner für Japanische Wachteln (Coturnix): Bestand mit Farbschlägen und Eierfarben verwalten, Bruten erfassen, Paarungen planen. Die App lernt aus jeder Brut, welche verdeckten Anlagen die Elterntiere tragen.

- **Paarung planen:** Henne und Hahn wählen → wahrscheinliche Farben der Töchter und Söhne, Eierfarbe der Töchter, verdeckte Anlagen (Spalter).
- **Bestand:** Tiere mit Ring, Geschlecht, Schlupf, Eltern, Farbschlag (Vorlage oder je Gen) und Eierfarbe.
- **Bruten:** Henne × Hahn, Eier, Schlupf, Küken als Farbgruppen. Geschlecht und Eierfarbe der Töchter lassen sich später nachtragen.
- **Gelernt:** Was die App aus Bruten und Abstammung über die Genetik der Tiere herausgefunden hat, plus Hinweise auf Bruten, die nicht zu den Eltern passen.
- **Sicherung:** Bestand als Text kopieren und auf einem anderen Gerät wieder einspielen.

## Farbschläge & Genetik

Die App nutzt die üblichen deutschen Farbschlagnamen und setzt sie aus den Genen zusammen:

| Gen | Erbgang | Farbschläge |
|---|---|---|
| Goldsprenkel/Gold/Gelb | Goldsprenkel 1×, Gold 2× (unvollständig dominant); Gelb dominant, reinerbig tödlich | Goldsprenkel (gelb-wildfarbig), Gold, Gelb/Hellgelb |
| Tenebrosus/Sparkley/Rotkopf | gleicher Genort; Tenebrosus unvollständig dominant, Sparkley dominant, Rotkopf rezessiv | Tenebrosus-Wild, Tenebrosus, Sparkley, Rotkopf |
| Schecken/Weiß | 1× Schecke, 2× Weiß | Hell-, Tenebrosus-, Schwarz-, Rot-, Blau-, Graufee-Schecken, Weiß |
| Schwarz | rezessiv oder dominant – in der App umschaltbar | Schwarz |
| Verdünnung | dominant | Silber, Hellsilber (2×), Blau, Blau-wildfarbig, Pastell |
| Fee | dominant | Falbfee (silber-wildfarbig), Perlfee (creme-wildfarbig), Graufee, Rotkopf-Fee |
| Calico | unvollständig dominant | Calico |
| Rot/Braun | geschlechtsgebunden rezessiv | Rot-wildfarbig, Braun-wildfarbig |
| Zimt | geschlechtsgebunden rezessiv | Zimt |
| Celadon / weiße Eier | rezessiv, nur an Eiern der Hennen sichtbar | Blau-/Grünleger, Weißleger |

Farbschlag-Namen werden aus den Genen zusammengesetzt (z. B. Graufee = Tenebrosus + Fee). Wo Quellen sich widersprechen, sind Annahmen im Reiter „Genetik“ der App beschrieben.

Das Lernen ist eine Bayes-Rechnung über den Stammbaum (Belief Propagation): Startannahme aus dem Aussehen, dann zählt jedes Küken als Beweis für die Genotypen der Eltern. Die Logik steht in `web/index.html` (Abschnitt „Genetik-Modell“).

## APK herunterladen (Android)

Bei jedem Push auf `main` baut GitHub Actions automatisch eine neue APK:

- **Releases** (rechte Seitenleiste im Repo) → neueste Version → `Wachtelstall-1.0.X.apk`
- oder **Actions** → „APK bauen“ → letzter Lauf → Artefakt

Auf dem Handy die APK öffnen und „Installation aus unbekannten Quellen“ erlauben. Neue Versionen installieren sich über die alte, die Daten bleiben erhalten.

## iPhone (Web-App)

`web/` wird über GitHub Pages veröffentlicht: **https://jacqueline1606.github.io/Jagd-Aufwand-App/**
In Safari öffnen → Teilen → „Zum Home-Bildschirm“.

> Einmalig nötig: Im Repo unter **Settings → Pages → Source** „**GitHub Actions**“ auswählen, danach den Workflow „Web-App veröffentlichen“ einmal neu starten.

## Daten

Alle Daten liegen nur auf dem Gerät (localStorage). Für Gerätewechsel: Bestand → „Sicherung“.

## Hinweis zur Signatur

Die APK wird mit einem festen Debug-Schlüssel (`app/debug.keystore`, Passwort `android`) signiert, damit Updates ohne Deinstallation möglich sind. Für den Play Store wäre ein eigener, geheimer Schlüssel nötig.

## Vorgänger

Die frühere Jagdaufwand-App (V1) liegt unverändert im Branch `jagdaufwand-v1`.
