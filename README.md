# PoisonPulse

Die neue Community-Website von PoisonPulse.

## Aktueller Stand

Dies ist die erste, neu aufgebaute Frontend-Version. Enthalten sind:

- Responsive Website mit Sidebar und mobiler Navigation
- Startseite mit Discord-CTA und Video-Teaser
- PoisnClan-Seite mit Clanstruktur
- Videos- und Live-Seite als vorbereitete Bereiche
- Login-/Registrierungsoberfläche (noch ohne Backend-Anbindung)

## Entwicklung

Voraussetzung: Node.js 20 oder neuer.

```bash
npm install
npm run dev
```

Für einen Produktionsbuild:

```bash
npm run build
npm run preview
```

## Konfiguration

`.env.example` dokumentiert die späteren Server-Konfigurationswerte für Discord, YouTube und Twitch. Zugangsdaten und API-Schlüssel dürfen niemals in Frontend-Dateien oder in den Browser-Build gelangen. Die tatsächliche Integration erfolgt später serverseitig.

## Nächste Schritte

1. Echtes PoisonPulse-Logo als Asset ergänzen.
2. Discord-, YouTube- und Twitch-Kanäle konfigurieren.
3. Node.js-Backend, Registrierung, Login und Admin-Freischaltung ergänzen.
4. Admin-Panel für Bot-Erstellung und Bot-Zuweisung bauen.
5. Mitgliederansicht mit ausschließlich Start-/Stop-Funktion integrieren.
