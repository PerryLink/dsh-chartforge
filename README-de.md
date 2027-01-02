<div align="center">

# dsh-chartforge

**Netzwerkfreies, Chromium-freies Diagramm- und Chart-Plugin für DSH: deterministisches Mermaid- und Statistik-SVG-Rendering mit SVG-XSS-Prüfung, CJK-Schrift-Fallback und hochauflösendem PNG-Export**

> Entwickelt für Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · **Deutsch** · [Русский](README-ru.md)

</div>

## Hauptfunktionen

- **Chromium-freies deterministisches Rendering**: Erzeugt reproduzierbare Mermaid-Architekturdiagramme sowie Balken- und Liniendiagramme als SVG über `diagram_render_mermaid` und `diagram_render_chart` ohne Headless-Browser.
- **Statische SVG-Sicherheits- & Layoutprüfung**: `diagram_lint_svg` erkennt `<script>`- und Fremdbild-XSS-Risiken, überlappende Koordinaten sowie fehlende `viewBox`-Attribute.
- **Automatisches CJK-Schrift-Fallback**: Mit `enforceCjkFontFallback` wird `Noto Sans CJK SC` / `Microsoft YaHei` ergänzt, um fehlende Glyphen zu vermeiden.
- **Hochauflösender PNG-Export**: Exportiert geprüfte SVGs per `diagram_export_png` zur direkten Einbettung in `dsh-officegen`-Dokumente.

## Schnellstart

Installiere das Plugin in deinem DSH-Profil:

```bash
dsh plugin --profile <name> add dsh-chartforge
```

Erstelle in einer DSH-Sitzung ein SVG mit `diagram_render_mermaid` oder `diagram_render_chart`, prüfe es mit `diagram_lint_svg` und exportiere es bei Bedarf mit `diagram_export_png`.

## Tool-Übersicht

| Tool | Grenze | Beschreibung |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | Isoliertes lokales Schreiben | Rendert Chromium-freie deterministische Mermaid-Architektur-/Flowchart-SVGs |
| `diagram_render_chart` | Isoliertes lokales Schreiben | Rendert deterministische Balken-, Linien- und Statistik-SVGs |
| `diagram_lint_svg` | Lokales Nur-Lesen | Prüft SVGs auf `<script>`-/Fremdbild-XSS, Überlappungen und fehlendes `viewBox` |
| `diagram_export_png` | Isoliertes lokales Schreiben | Exportiert geprüfte SVGs als hochauflösende PNGs für `dsh-officegen` |

## Konfiguration

| Schlüssel | Typ | Standard | Beschreibung |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Aktiviert oder deaktiviert die `dsh-chartforge`-Plugin-Tools |
| `enforceCjkFontFallback` | `boolean` | `true` | Injiziert `Noto Sans CJK SC` / `Microsoft YaHei` als CJK-Schrift-Fallback |
| `maxSummaryBytes` | `number` | `8192` | Maximale Byte-Größe strukturierter Zusammenfassungen für den Agenten |

## Sicherheit & Isolation

- **Deklariert als `network:none`**: Rendering, Prüfung und PNG-Export laufen vollständig offline ohne externe Schriftarten oder Bilder.
- **Statischer SVG-XSS-Schutz**: Erkennt `<script>`-Elemente und externe Referenzen vor dem Einbetten.
- **Isolierte Ausgabe & Größenlimit**: Schreibt nur ins isolierte Ausgabeverzeichnis und begrenzt Ausgaben über `maxSummaryBytes`.

## Dokumentation & Lizenz

- Markttexte: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Lizenz: [LICENSE](LICENSE)
