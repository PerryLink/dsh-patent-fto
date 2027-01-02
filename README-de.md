<div align="center">

# dsh-patent-fto

**Offline-first BYOD Patent- & FTO-Vorprüfungs-Plugin für DSH: Art.-19-Vertraulichkeits-Gate, chinesisches 3-Typen-Routing, Merkmalsvergleichsmatrix und Prüfer-X/Y-Zitations-Snowballing**

> Entwickelt für Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · **Deutsch** · [Русский](README-ru.md)

</div>

## Hauptfunktionen

- **Art.-19-Vertraulichkeits-Gate**: `patent_fto_preflight_check` blockiert ungenehmigte externe Abfragen für nicht angemeldete Erfindungen und erzwingt `offline-byod`.
- **Offline-BYOD-Patentanalyse**: `patent_fto_analyze_byod` verarbeitet lokale PatSnap-/IncoPat-/Espacenet-CSV/JSON-Exporte, ohne technische Offenbarungen zu übertragen.
- **3-Typen-Routing & Merkmalsmatrix**: Erzeugt eine vorläufige wörtliche/äquivalente Vergleichsmatrix samt Prüfer-X/Y-Zitationshinweisen.
- **Optionaler geschützter EPO-OPS-Subpath**: `dsh-patent-fto/epo-ops` erzwingt `ART19_CONFIDENTIALITY_BLOCK`, ein `3.5 GB/Woche`-Limit und bereinigte CQL-Abfragen.

## Schnellstart

Installiere das Plugin in deinem DSH-Profil:

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

Führe in einer DSH-Sitzung zuerst `patent_fto_preflight_check` aus und übergib dann `technicalFeatures` sowie lokale Patent-CSV/JSON-Daten an `patent_fto_analyze_byod`.

## Tool-Übersicht

| Tool | Grenze | Beschreibung |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | Lokales Nur-Lesen | Prüft den Vertraulichkeitsstatus und legt `offline-byod` vs. `external-ops` fest |
| `patent_fto_analyze_byod` | Lokales Nur-Lesen | Analysiert lokale Patent-JSON/CSV-Exporte für Merkmalsmatrizen und X/Y-Hinweise |

## Konfiguration

Der Standard-BYOD-Modus ist konfigurationsfrei (`config: {}` in `cordis.patch.yml`), ohne API-Schlüssel oder Netzwerkzugriff. Details zu Parametern und CSV-Spalten stehen in [docs/configuration.md](docs/configuration.md).

## Sicherheit & Isolation

- **Standardmäßig `network:none` & `credentials:none`**: Die BYOD-Vorprüfung läuft vollständig offline.
- **Verbindliches Art.-19-Gate**: Sowohl Preflight als auch der optionale `epo-ops`-Adapter erzwingen die Vertraulichkeitsprüfung.
- **Keine Rechtsberatung**: Ausgaben dienen nur der internen technischen Vorprüfung und **stellen kein formelles FTO-Rechtsgutachten dar**.

## Dokumentation & Lizenz

- Parameter- & CSV-Referenz: [docs/configuration.md](docs/configuration.md)
- Markttexte: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Lizenz: [LICENSE](LICENSE)
