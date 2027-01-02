<div align="center">

# dsh-chartforge

**DSH용 무네트워크·Chromium 미사용 다이어그램 및 차트 플러그인: 결정론적 Mermaid 아키텍처·통계 차트 SVG 렌더링, SVG XSS 검사, CJK 폰트 폴백 및 고해상도 PNG 내보내기 제공**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` 호환 · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · **한국어** · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 주요 기능

- **Chromium 없는 결정론적 Mermaid 및 통계 차트 렌더링**: 헤드리스 브라우저 없이 `diagram_render_mermaid`와 `diagram_render_chart`로 재현 가능한 SVG를 로컬에서 생성합니다.
- **정적 SVG 보안 및 레이아웃 검사**: `diagram_lint_svg`로 `<script>`·외부 이미지 XSS 위험, 좌표 겹침, `viewBox` 누락을 탐지합니다.
- **자동 CJK 폰트 폴백 주입**: `enforceCjkFontFallback` 활성화 시 `Noto Sans CJK SC` / `Microsoft YaHei` 폴백을 주입해 글자 깨짐을 방지합니다.
- **고해상도 PNG 내보내기**: 검증된 SVG를 `diagram_export_png`로 내보내 `dsh-officegen` 문서에 바로 삽입할 수 있습니다.

## 빠른 시작

DSH 프로필에 플러그인을 설치합니다:

```bash
dsh plugin --profile <name> add dsh-chartforge
```

DSH 세션에서 `diagram_render_mermaid` 또는 `diagram_render_chart`로 SVG를 생성하고 `diagram_lint_svg`로 검증한 뒤 필요하면 `diagram_export_png`로 PNG를 내보내세요.

## 도구 목록

| 도구 이름 | 권한 경계 | 설명 |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | 로컬 격리 쓰기 | Chromium 없이 결정론적 Mermaid 아키텍처·플로차트 SVG 렌더링 |
| `diagram_render_chart` | 로컬 격리 쓰기 | 막대·선형 등 결정론적 통계 차트 SVG 렌더링 |
| `diagram_lint_svg` | 로컬 읽기 전용 | SVG의 `<script>`·외부 이미지 XSS 위험, 좌표 겹침, `viewBox` 누락 검사 |
| `diagram_export_png` | 로컬 격리 쓰기 | 검증된 SVG를 `dsh-officegen` 삽입용 고해상도 PNG로 내보내기 |

## 설정

| 키 | 타입 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | `dsh-chartforge` 플러그인 도구 활성화 여부 |
| `enforceCjkFontFallback` | `boolean` | `true` | `Noto Sans CJK SC` / `Microsoft YaHei` CJK 폰트 폴백 자동 주입 |
| `maxSummaryBytes` | `number` | `8192` | 에이전트에 반환하는 구조화 요약의 최대 바이트 크기 |

## 보안 및 격리

- **`network:none` 선언**: 렌더링, 검사, PNG 내보내기가 모두 오프라인으로 동작하며 외부 폰트나 원격 이미지를 불러오지 않습니다.
- **정적 SVG XSS 방어**: 문서 삽입 전 `<script>` 태그와 외부 리소스 참조를 사전에 차단합니다.
- **격리 출력 및 크기 제한**: 격리된 출력 디렉터리만 사용하며 `maxSummaryBytes`로 응답 크기를 제한합니다.

## 문서 및 라이선스

- 마켓 소개 문서: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- 스크린샷 스토리보드: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 라이선스: [LICENSE](LICENSE)
