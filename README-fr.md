<div align="center">

# dsh-chartforge

**Plugin de diagrammes et graphiques sans réseau ni Chromium pour DSH : rendu déterministe Mermaid et graphiques statistiques SVG avec audit XSS, repli de polices CJK et export PNG haute résolution**

> Conçu pour Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · **Français** · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Fonctionnalités principales

- **Rendu déterministe sans Chromium** : Générez des diagrammes d'architecture Mermaid et des graphiques statistiques SVG en local via `diagram_render_mermaid` et `diagram_render_chart` sans navigateur headless.
- **Audit statique de sécurité et mise en page SVG** : `diagram_lint_svg` détecte les risques XSS (`<script>`, images externes), les chevauchements de coordonnées et l'absence de `viewBox`.
- **Repli automatique de polices CJK** : Avec `enforceCjkFontFallback`, injecte `Noto Sans CJK SC` / `Microsoft YaHei` pour éviter les glyphes manquants.
- **Export PNG haute résolution** : Exportez les SVG validés via `diagram_export_png` pour les intégrer directement dans `dsh-officegen`.

## Démarrage rapide

Installez le plugin dans votre profil DSH :

```bash
dsh plugin --profile <name> add dsh-chartforge
```

Dans une session DSH, créez un SVG avec `diagram_render_mermaid` ou `diagram_render_chart`, vérifiez-le avec `diagram_lint_svg`, puis exportez-le via `diagram_export_png` si nécessaire.

## Liste des outils

| Outil | Périmètre | Description |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | Écriture locale isolée | Rend des diagrammes Mermaid déterministes en SVG sans Chromium |
| `diagram_render_chart` | Écriture locale isolée | Rend des graphiques statistiques en barres ou lignes au format SVG |
| `diagram_lint_svg` | Lecture seule locale | Analyse les risques XSS (`<script>` / images externes), chevauchements et `viewBox` manquant |
| `diagram_export_png` | Écriture locale isolée | Exporte les SVG vérifiés en PNG haute résolution pour `dsh-officegen` |

## Configuration

| Clé | Type | Défaut | Description |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Active ou désactive les outils du plugin `dsh-chartforge` |
| `enforceCjkFontFallback` | `boolean` | `true` | Injecte la chaîne de repli CJK (`Noto Sans CJK SC` / `Microsoft YaHei`) |
| `maxSummaryBytes` | `number` | `8192` | Taille maximale en octets du résumé structuré retourné à l'agent |

## Sécurité et isolation

- **Déclaré `network:none`** : Rendu, audit et export PNG s'exécutent entièrement hors ligne, sans polices ni images distantes.
- **Garde-fous statiques XSS SVG** : Repère les balises `<script>` et références externes avant intégration.
- **Sortie isolée et bornée** : Écriture limitée au répertoire isolé et résumé plafonné par `maxSummaryBytes`.

## Documentation et licence

- Textes de marché : [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Scénario de captures : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licence : [LICENSE](LICENSE)
