<div align="center">

# dsh-patent-fto

**Complemento BYOD sin conexión de análisis preliminar de patentes y FTO para DSH: puerta de confidencialidad Art. 19, enrutamiento de 3 tipos en China, matriz de características técnicas y citas X/Y**

> Compatible con Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · **Español** · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Características principales

- **Puerta de confidencialidad Art. 19**: `patent_fto_preflight_check` bloquea consultas externas sobre invenciones no presentadas sin autorización y fuerza el modo `offline-byod`.
- **Análisis BYOD sin conexión**: `patent_fto_analyze_byod` procesa lotes CSV/JSON locales de PatSnap, IncoPat o Espacenet sin sacar tu diseño del equipo.
- **Enrutamiento y matriz de características**: Genera una matriz preliminar literal/equivalente junto con pistas de citas X/Y del examinador.
- **Subruta opcional EPO OPS controlada**: `dsh-patent-fto/epo-ops` aplica `ART19_CONFIDENTIALITY_BLOCK`, tope de `3.5 GB/semana` y CQL saneado.

## Inicio rápido

Instala el complemento en tu perfil de DSH:

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

En una sesión de DSH, ejecuta `patent_fto_preflight_check` y luego pasa `technicalFeatures` junto con tu CSV/JSON local a `patent_fto_analyze_byod`.

## Lista de herramientas

| Herramienta | Límite | Descripción |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | Solo lectura local | Evalúa el estado de revisión de confidencialidad y fija `offline-byod` o `external-ops` |
| `patent_fto_analyze_byod` | Solo lectura local | Analiza JSON o CSV locales de patentes para generar la matriz de características y citas X/Y |

## Configuración

El modo BYOD predeterminado no requiere configuración (`config: {}` en `cordis.patch.yml`), claves API ni acceso de red. Consulta [docs/configuration.md](docs/configuration.md) para los esquemas y cabeceras CSV.

## Seguridad y aislamiento

- **Por defecto `network:none` y `credentials:none`**: El cribado BYOD se ejecuta totalmente sin conexión.
- **Control obligatorio Art. 19**: Tanto el preflight como el adaptador opcional `epo-ops` aplican el bloqueo de confidencialidad.
- **No es asesoramiento legal**: Los resultados son solo referencia interna preliminar y **no constituyen un dictamen legal FTO formal**.

## Documentación y licencia

- Esquemas y cabeceras CSV: [docs/configuration.md](docs/configuration.md)
- Textos de mercado: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Guion de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licencia: [LICENSE](LICENSE)
