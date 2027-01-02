<div align="center">

# dsh-chartforge

**Complemento de diagramas y gráficos sin red ni Chromium para DSH: renderizado determinista de Mermaid y gráficos estadísticos en SVG con auditoría XSS, respaldo de fuentes CJK y exportación PNG de alta resolución**

> Compatible con Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · **Español** · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Características principales

- **Renderizado determinista sin Chromium**: Genera diagramas de arquitectura Mermaid y gráficos estadísticos de barras o líneas en SVG mediante `diagram_render_mermaid` y `diagram_render_chart` sin navegador headless.
- **Auditoría estática de seguridad y diseño SVG**: `diagram_lint_svg` detecta riesgos XSS por `<script>` o imágenes externas, superposición de coordenadas y ausencia de `viewBox`.
- **Respaldo automático de fuentes CJK**: Con `enforceCjkFontFallback` activado, inyecta `Noto Sans CJK SC` / `Microsoft YaHei` para evitar caracteres rotos.
- **Exportación PNG de alta resolución**: Convierte SVG verificados con `diagram_export_png` para incrustarlos en documentos de `dsh-officegen`.

## Inicio rápido

Instala el complemento en tu perfil de DSH:

```bash
dsh plugin --profile <name> add dsh-chartforge
```

En una sesión de DSH, genera un SVG con `diagram_render_mermaid` o `diagram_render_chart`, audítalo con `diagram_lint_svg` y expórtalo con `diagram_export_png` si necesitas PNG.

## Lista de herramientas

| Herramienta | Límite | Descripción |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | Escritura local aislada | Renderiza diagramas Mermaid deterministas en SVG sin Chromium |
| `diagram_render_chart` | Escritura local aislada | Renderiza gráficos estadísticos de barras y líneas en SVG |
| `diagram_lint_svg` | Solo lectura local | Detecta XSS (`<script>` / imágenes externas), solapamientos y falta de `viewBox` |
| `diagram_export_png` | Escritura local aislada | Exporta SVG verificados a PNG de alta resolución para `dsh-officegen` |

## Configuración

| Clave | Tipo | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Activa o desactiva las herramientas del complemento `dsh-chartforge` |
| `enforceCjkFontFallback` | `boolean` | `true` | Inyecta respaldo de fuentes CJK (`Noto Sans CJK SC` / `Microsoft YaHei`) |
| `maxSummaryBytes` | `number` | `8192` | Límite máximo en bytes del resumen estructurado devuelto al agente |

## Seguridad y aislamiento

- **Declarado `network:none`**: Todo el renderizado, análisis y exportación se ejecuta sin conexión ni descarga de fuentes remotas.
- **Protección estática frente a XSS en SVG**: Bloquea etiquetas `<script>` y referencias externas antes de incrustar el gráfico.
- **Salida aislada y acotada**: Escribe únicamente en el directorio aislado y limita el resumen con `maxSummaryBytes`.

## Documentación y licencia

- Textos de mercado: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Guion de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licencia: [LICENSE](LICENSE)
