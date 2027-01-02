<div align="center">

# dsh-chartforge

**DSH के लिए ज़ीरो-नेटवर्क, Chromium-मुक्त डायग्राम और चार्ट प्लगइन: निर्धारित Mermaid आर्किटेक्चर व सांख्यिकीय SVG रेंडरिंग, SVG XSS लिंटिंग, CJK फ़ॉन्ट फ़ॉलबैक और उच्च-रिज़ॉल्यूशन PNG एक्सपोर्ट**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` के लिए · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-diagram-forge`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · **हिन्दी** · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## मुख्य विशेषताएँ

- **Chromium-मुक्त निर्धारित Mermaid और चार्ट रेंडरिंग**: बिना हेडलेस ब्राउज़र के `diagram_render_mermaid` और `diagram_render_chart` से स्थानीय SVG बनाएँ।
- **स्टैटिक SVG सुरक्षा और लेआउट लिंटिंग**: `diagram_lint_svg` से `<script>` या बाहरी इमेज XSS जोखिम, ओवरलैपिंग कोऑर्डिनेट्स और गायब `viewBox` की जांच करें।
- **स्वचालित CJK फ़ॉन्ट फ़ॉलबैक**: `enforceCjkFontFallback` सक्षम होने पर `Noto Sans CJK SC` / `Microsoft YaHei` फ़ॉलबैक इंजेक्ट करता है।
- **उच्च-रिज़ॉल्यूशन PNG एक्सपोर्ट**: सत्यापित SVG को `diagram_export_png` से PNG में बदलें ताकि `dsh-officegen` दस्तावेज़ों में सीधे जोड़ा जा सके।

## त्वरित शुरुआत

अपने DSH प्रोफ़ाइल में प्लगइन इंस्टॉल करें:

```bash
dsh plugin --profile <name> add dsh-chartforge
```

DSH सत्र में `diagram_render_mermaid` या `diagram_render_chart` चलाएँ, `diagram_lint_svg` से जांचें और आवश्यकतानुसार `diagram_export_png` से PNG एक्सपोर्ट करें।

## टूल सूची

| टूल | सीमा | विवरण |
| :--- | :--- | :--- |
| `diagram_render_mermaid` | स्थानीय आइसोलेटेड लेखन | Chromium-मुक्त निर्धारित Mermaid आर्किटेक्चर/फ़्लोचार्ट SVG रेंडरिंग |
| `diagram_render_chart` | स्थानीय आइसोलेटेड लेखन | निर्धारित बार, लाइन और सांख्यिकीय चार्ट SVG रेंडरिंग |
| `diagram_lint_svg` | स्थानीय रीड-ओनली | `<script>` / बाहरी इमेज XSS जोखिम, ओवरलैप और गायब `viewBox` की जांच |
| `diagram_export_png` | स्थानीय आइसोलेटेड लेखन | सत्यापित SVG को `dsh-officegen` के लिए उच्च-रिज़ॉल्यूशन PNG में एक्सपोर्ट |

## कॉन्फ़िगरेशन

| कुंजी | प्रकार | डिफ़ॉल्ट | विवरण |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | `dsh-chartforge` प्लगइन टूल्स को सक्षम या अक्षम करता है |
| `enforceCjkFontFallback` | `boolean` | `true` | `Noto Sans CJK SC` / `Microsoft YaHei` फ़ॉन्ट फ़ॉलबैक इंजेक्ट करता है |
| `maxSummaryBytes` | `number` | `8192` | एजेंट को लौटाए जाने वाले संरचित सारांश की अधिकतम बाइट सीमा |

## सुरक्षा और आइसोलेशन

- **घोषित `network:none`**: रेंडरिंग, लिंटिंग और PNG एक्सपोर्ट पूरी तरह ऑफ़लाइन चलते हैं।
- **स्टैटिक SVG XSS सुरक्षा**: एम्बेड करने से पहले `<script>` और बाहरी संदर्भों को चिह्नित करता है।
- **आइसोलेटेड आउटपुट और बाइट सीमा**: केवल आइसोलेटेड डायरेक्टरी में लिखता है और `maxSummaryBytes` लागू करता है।

## दस्तावेज़ और लाइसेंस

- मार्केट विवरण: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- स्क्रीनशॉट स्टोरीबोर्ड: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- लाइसेंस: [LICENSE](LICENSE)
