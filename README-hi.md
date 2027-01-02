<div align="center">

# dsh-patent-fto

**DSH के लिए ऑफ़लाइन-फ़र्स्ट BYOD पेटेंट और FTO प्रारंभिक तुलना प्लगइन: अनुच्छेद 19 गोपनीयता गेट, 3-प्रकार पेटेंट रूटिंग, तकनीकी विशेषता मैट्रिक्स और परीक्षक X/Y उद्धरण स्नोबॉलिंग**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` के लिए · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · **हिन्दी** · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## मुख्य विशेषताएँ

- **अनुच्छेद 19 गोपनीयता समीक्षा गेट**: `patent_fto_preflight_check` बिना अनुमति वाले बाहरी अनुरोधों को रोकता है और `offline-byod` मोड सुनिश्चित करता है।
- **ऑफ़लाइन BYOD पेटेंट बैच विश्लेषण**: `patent_fto_analyze_byod` स्थानीय PatSnap / IncoPat / Espacenet CSV या JSON फ़ाइलों को मशीन पर ही प्रोसेस करता है।
- **3-प्रकार रूटिंग और विशेषता मैट्रिक्स**: तकनीकी विशेषताओं की प्रारंभिक तुलना मैट्रिक्स तथा परीक्षक X/Y उद्धरण संकेत तैयार करता है।
- **वैकल्पिक नियंत्रित EPO OPS सबपाथ**: `dsh-patent-fto/epo-ops` में `ART19_CONFIDENTIALITY_BLOCK` और `3.5 GB/week` सीमा लागू है।

## त्वरित शुरुआत

अपने DSH प्रोफ़ाइल में प्लगइन इंस्टॉल करें:

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

DSH सत्र में पहले `patent_fto_preflight_check` चलाएँ और फिर `technicalFeatures` व स्थानीय पेटेंट CSV/JSON के साथ `patent_fto_analyze_byod` कॉल करें।

## टूल सूची

| टूल | सीमा | विवरण |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | स्थानीय रीड-ओनली | गोपनीयता समीक्षा स्थिति जांचकर `offline-byod` या `external-ops` तय करता है |
| `patent_fto_analyze_byod` | स्थानीय रीड-ओनली | स्थानीय पेटेंट JSON/CSV से प्रारंभिक विशेषता मैट्रिक्स व X/Y उद्धरण संकेत बनाता है |

## कॉन्फ़िगरेशन

डिफ़ॉल्ट BYOD मोड ज़ीरो-कॉन्फ़िगरेशन (`cordis.patch.yml` में `config: {}`) है और इसमें कोई API कुंजी या नेटवर्क कॉल नहीं चाहिए। विवरण के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा और आइसोलेशन

- **डिफ़ॉल्ट `network:none` और `credentials:none`**: मुख्य BYOD विश्लेषण पूरी तरह ऑफ़लाइन चलता है।
- **अनिवार्य गोपनीयता गेट**: प्रीफ़्लाइट और वैकल्पिक `epo-ops` दोनों में अनुच्छेद 19 जांच लागू रहती है।
- **कानूनी सलाह नहीं**: परिणाम केवल आंतरिक प्रारंभिक संदर्भ हैं और **औपचारिक FTO कानूनी राय नहीं हैं**।

## दस्तावेज़ और लाइसेंस

- पैरामीटर और CSV संदर्भ: [docs/configuration.md](docs/configuration.md)
- मार्केट विवरण: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- स्क्रीनशॉट स्टोरीबोर्ड: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- लाइसेंस: [LICENSE](LICENSE)
