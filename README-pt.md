<div align="center">

# dsh-chartforge

**Plugin de diagramas e gráficos sem rede e sem Chromium para DSH: renderização determinística de Mermaid e gráficos estatísticos em SVG com auditoria XSS, fallback de fontes CJK e exportação PNG em alta resolução**

> Compatível com Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · **Português** · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Principais recursos

- **Renderização determinística sem Chromium**: Gere diagramas de arquitetura Mermaid e gráficos de barras/linhas em SVG via `diagram_render_mermaid` e `diagram_render_chart` sem navegador headless.
- **Auditoria estática de segurança e layout SVG**: `diagram_lint_svg` verifica riscos XSS (`<script>` e imagens externas), sobreposição de coordenadas e ausência de `viewBox`.
- **Fallback automático de fontes CJK**: Com `enforceCjkFontFallback` ativo, injeta `Noto Sans CJK SC` / `Microsoft YaHei` para evitar glifos ausentes.
- **Exportação PNG em alta resolução**: Exporte SVGs validados via `diagram_export_png` para incorporação direta em documentos do `dsh-officegen`.

## Início rápido

Instale o plugin no seu perfil DSH:

```bash
dsh plugin --profile <name> add dsh-chartforge
```

Em uma sessão do DSH, gere o SVG com `diagram_render_mermaid` ou `diagram_render_chart`, audite com `diagram_lint_svg` e exporte com `diagram_export_png` quando precisar de PNG.

## Lista de ferramentas

| Ferramenta | Limite | Descrição |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | Escrita local isolada | Renderiza diagramas Mermaid determinísticos em SVG sem Chromium |
| `diagram_render_chart` | Escrita local isolada | Renderiza gráficos estatísticos de barras e linhas em SVG |
| `diagram_lint_svg` | Somente leitura local | Verifica riscos XSS (`<script>` / imagens externas), sobreposições e falta de `viewBox` |
| `diagram_export_png` | Escrita local isolada | Exporta SVGs validados para PNG de alta resolução para `dsh-officegen` |

## Configuração

| Chave | Tipo | Padrão | Descrição |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Ativa ou desativa as ferramentas do plugin `dsh-chartforge` |
| `enforceCjkFontFallback` | `boolean` | `true` | Injeta fallback de fontes CJK (`Noto Sans CJK SC` / `Microsoft YaHei`) |
| `maxSummaryBytes` | `number` | `8192` | Tamanho máximo em bytes do resumo estruturado retornado ao agente |

## Segurança e isolamento

- **Declarado `network:none`**: Renderização, auditoria e exportação funcionam totalmente offline, sem fontes ou imagens remotas.
- **Barreira estática contra XSS em SVG**: Identifica `<script>` e referências externas antes da incorporação.
- **Saída isolada e limitada**: Grava apenas no diretório local isolado e aplica `maxSummaryBytes`.

## Documentação e licença

- Textos de mercado: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Roteiro de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licença: [LICENSE](LICENSE)
