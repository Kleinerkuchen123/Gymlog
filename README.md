# Gym-Log McFit Bayreuth

Trainings-Tracker: Besuche zählen, Geräte, Gewicht und Wiederholungen eintragen, Fortschritt ansehen.
Läuft über GitHub Pages, die Daten liegen in Firebase (Realtime Database) und werden mit Google-Anmeldung geschützt.

## Dateien

| Datei | Wofür |
|---|---|
| `index.html` | Die Seite (Aussehen) |
| `app.js` | Die ganze Logik: Training, Verlauf, Fortschritt, Geräte |
| `store-firebase.js` | Speichern und Laden über Firebase |
| `firebase-config.js` | **Deine** Firebase-Daten – musst du ausfüllen |
| `database.rules.json` | Sicherheitsregeln: Jeder sieht nur seine eigenen Daten |

## Einrichtung (einmalig, ca. 10 Minuten)

1. **Firebase-Projekt anlegen**
   [console.firebase.google.com](https://console.firebase.google.com) → *Projekt hinzufügen* → z. B. `gymlog` (Google Analytics kannst du ausschalten).

2. **Web-App anlegen**
   Projektübersicht → Symbol `</>` (Web) → Name z. B. `gymlog` → *App registrieren*.
   Den angezeigten `firebaseConfig`-Block kopieren und die Werte in `firebase-config.js` eintragen.

3. **Google-Anmeldung einschalten**
   *Build → Authentication → Jetzt starten → Anmeldemethode → Google → Aktivieren → Speichern.*
   Dann unter *Authentication → Einstellungen → Autorisierte Domains* → `kleinerkuchen123.github.io` hinzufügen.

4. **Datenbank anlegen**
   *Build → Realtime Database → Datenbank erstellen* → Standort Europa → im **gesperrten Modus** starten.
   Danach Reiter *Regeln* → den Inhalt von `database.rules.json` reinkopieren → *Veröffentlichen*.

5. **GitHub Pages einschalten**
   Im Repo: *Settings → Pages → Source: Deploy from a branch → Branch `main`, Ordner `/ (root)` → Save.*
   Nach 1–2 Minuten läuft die Seite unter `https://kleinerkuchen123.github.io/<Repo-Name>/`.

6. Seite öffnen → *Mit Google anmelden* → loslegen. Auf dem Handy am besten über *Zum Startbildschirm hinzufügen*, dann ist es wie eine App.

## Fotos von den Geräten

Bei jedem Gerät gibt es den Knopf **Foto machen**: Handy-Kamera oder Galerie, das Bild wird automatisch verkleinert und in Firebase gespeichert (`users/<uid>/photos`). Antippen = groß anzeigen.

## Eigene Geräte

Fehlende Geräte kannst du direkt auf der Seite unter **Geräte** hinzufügen.
Feste Geräte für alle stehen in `app.js` in der Liste `BASE` – eine Zeile pro Gerät:

```js
["id","Name","gruppe","skizze","Tipp zur Technik"],
```

Gruppen: `beine`, `brust`, `ruecken`, `schultern`, `arme`, `bauch`.
Skizzen: `press`, `shoulder`, `incline`, `legpress`, `legext`, `legcurl`, `pulldown`, `row`, `cable`, `bench`, `smith`, `fly`, `revfly`, `hyper`, `dumbbell`, `curl`, `dips`, `abs`, `tower`, `assist`, `calf`, `adduct`, `rotation`, `plank`.
