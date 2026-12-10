# PoisonPulse

Die Community-Website von PoisonPulse.

## Aktueller Stand

Enthalten sind:

- Responsive Website mit Sidebar und mobiler Navigation
- Startseite mit Community- und Video-Teasern
- PoisnClan-Seite mit derzeit statischer Clanstruktur
- Videos- und Live-Seite als vorbereitete Integrationsbereiche
- Login-/Registrierungsoberfläche ohne Backend-Anbindung
- Tastaturbedienbarer Dialog mit Fokussteuerung
- Browsernavigation mit funktionierendem Zurück/Vorwärts-Verhalten
- CI-Prüfung mit Smoke-Tests, Produktionsbuild und Dependency-Audit

**Wichtig:** Login, Registrierung, Clanverwaltung, YouTube-Uploads und Twitch-Livestatus sind noch nicht mit echten Diensten verbunden. Die Website zeigt diese Bereiche transparent als nicht konfiguriert an. Es werden keine Login-Daten übertragen.

## Entwicklung

Voraussetzung: Node.js 20 oder neuer.

```bash
npm install
npm run dev
```

Tests und Produktionsbuild:

```bash
npm test
npm run build
npm run preview
```

Der Vite-Entwicklungsserver ist standardmäßig nur lokal erreichbar. Für einen absichtlich extern erreichbaren Entwicklungsserver sollte ein abgesichertes Netzwerk und eine passende Vite-Konfiguration verwendet werden.

## Öffentliche Kanal-Links

Die öffentlichen Links werden derzeit in `src/main.js` im Objekt `CONFIG` gesetzt:

- `discordInviteUrl`
- `youtubeChannelUrl`
- `twitchChannelUrl`

Es dürfen dort ausschließlich öffentliche URLs stehen. API-Schlüssel, Client-Secrets und andere Zugangsdaten gehören ausschließlich in ein serverseitiges Backend und niemals in den Browser-Build.

`.env.example` dokumentiert die geplanten Server-Konfigurationswerte für eine spätere Backend-Phase. Das aktuelle Frontend liest diese Variablen noch nicht ein.

## Noch notwendige Produktentscheidungen und Backend-Arbeiten

1. Echtes PoisonPulse-Logo und finale Medien-Assets ergänzen.
2. Discord-, YouTube- und Twitch-Kanäle konfigurieren.
3. Backend-Technologie, Hosting, Datenbank und Session-/OAuth-Konzept festlegen.
4. Registrierung, Login, Passwort-Reset, E-Mail-Verifizierung und Admin-Freischaltung serverseitig implementieren.
5. Rollen- und Rechtekonzept mit serverseitiger Prüfung umsetzen.
6. Admin-Panel für Bot-Erstellung und Bot-Zuweisung bauen.
7. Mitgliederansicht mit ausschließlich erlaubter Start-/Stop-Funktion integrieren.
8. Echte Browser-, Accessibility-, Security- und Deployment-Tests durchführen.

Bot-Steuerung darf erst nach einer serverseitigen Autorisierung und einer Prüfung der erlaubten Aktionen eingebunden werden.
