<div align="center">

# dsh-chartforge

**Автономный плагин диаграмм и графиков без Chromium для DSH: детерминированный рендеринг схем Mermaid и статистических графиков SVG со статическим XSS-аудитом, фолбэком CJK-шрифтов и экспортом PNG высокого разрешения**

> Совместим с Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · **Русский**

</div>

## Основные возможности

- **Детерминированный рендеринг без Chromium**: Создавайте воспроизводимые схемы Mermaid и столбчатые/линейные графики SVG локально через `diagram_render_mermaid` и `diagram_render_chart` без headless-браузера.
- **Статический аудит безопасности и вёрстки SVG**: `diagram_lint_svg` выявляет риски XSS (`<script>` и внешние изображения), наложение координат и отсутствие `viewBox`.
- **Автоматический фолбэк шрифтов CJK**: При включённом `enforceCjkFontFallback` подставляет `Noto Sans CJK SC` / `Microsoft YaHei`, предотвращая искажение иероглифов.
- **Экспорт PNG высокого разрешения**: Преобразуйте проверенные SVG через `diagram_export_png` для вставки в документы `dsh-officegen`.

## Быстрый старт

Установите плагин в ваш профиль DSH:

```bash
dsh plugin --profile <name> add dsh-chartforge
```

В сессии DSH сгенерируйте SVG с помощью `diagram_render_mermaid` или `diagram_render_chart`, проверьте его через `diagram_lint_svg` и при необходимости экспортируйте в PNG через `diagram_export_png`.

## Список инструментов

| Инструмент | Граница | Описание |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | Локальная изолированная запись | Детерминированный рендеринг схем и блок-схем Mermaid в SVG без Chromium |
| `diagram_render_chart` | Локальная изолированная запись | Детерминированный рендеринг столбчатых, линейных и статистических SVG-графиков |
| `diagram_lint_svg` | Локальное только чтение | Проверяет SVG на `<script>`/внешние изображения (XSS), наложения и отсутствие `viewBox` |
| `diagram_export_png` | Локальная изолированная запись | Экспортирует проверенные SVG в PNG высокого разрешения для `dsh-officegen` |

## Конфигурация

| Ключ | Тип | По умолчанию | Описание |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Включает или отключает инструменты плагина `dsh-chartforge` |
| `enforceCjkFontFallback` | `boolean` | `true` | Подставляет цепочку шрифтов CJK (`Noto Sans CJK SC` / `Microsoft YaHei`) |
| `maxSummaryBytes` | `number` | `8192` | Максимальный размер структурированной сводки для агента в байтах |

## Безопасность и изоляция

- **Заявлено `network:none`**: Рендеринг, аудит и экспорт PNG выполняются полностью офлайн без загрузки удалённых шрифтов и изображений.
- **Статическая защита от SVG XSS**: Выявляет теги `<script>` и внешние ссылки до встраивания в документы.
- **Изолированный вывод и лимит размера**: Запись ограничена изолированным каталогом, а сводка — параметром `maxSummaryBytes`.

## Документация и лицензия

- Описания для каталога: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Сценарий скриншотов: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Лицензия: [LICENSE](LICENSE)
