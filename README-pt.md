<div align="center">

# dsh-patent-fto

**Plugin BYOD offline-first de triagem preliminar de patentes e FTO para DSH: barreira de confidencialidade Art. 19, roteamento de 3 tipos na China, matriz de características técnicas e citações X/Y**

> Compatível com Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · **Português** · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Principais recursos

- **Barreira de confidencialidade Art. 19**: `patent_fto_preflight_check` bloqueia consultas externas sem liberação e direciona para `offline-byod`.
- **Análise BYOD offline**: `patent_fto_analyze_byod` lê lotes CSV/JSON locais do PatSnap, IncoPat ou Espacenet sem enviar sua invenção para fora da máquina.
- **Roteamento e matriz de características**: Gera matriz preliminar literal/equivalência e pistas de citações X/Y do examinador.
- **Subcaminho opcional EPO OPS protegido**: `dsh-patent-fto/epo-ops` aplica `ART19_CONFIDENTIALITY_BLOCK`, limite de `3.5 GB/semana` e CQL sanitizado.

## Início rápido

Instale o plugin no seu perfil DSH:

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

Em uma sessão do DSH, execute `patent_fto_preflight_check` primeiro e depois envie `technicalFeatures` e seu CSV/JSON local para `patent_fto_analyze_byod`.

## Lista de ferramentas

| Ferramenta | Limite | Descrição |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | Somente leitura local | Verifica o status de revisão de confidencialidade e define `offline-byod` vs. `external-ops` |
| `patent_fto_analyze_byod` | Somente leitura local | Analisa JSON ou CSV locais de patentes para gerar matriz de características e citações X/Y |

## Configuração

O modo BYOD padrão é zero-configuração (`config: {}` em `cordis.patch.yml`), sem chaves de API nem tráfego de rede. Consulte [docs/configuration.md](docs/configuration.md) para parâmetros e cabeçalhos CSV.

## Segurança e isolamento

- **Padrão `network:none` e `credentials:none`**: A triagem BYOD ocorre totalmente offline.
- **Barreira obrigatória Art. 19**: Tanto a pré-verificação quanto o adaptador opcional `epo-ops` reforçam o bloqueio de confidencialidade.
- **Não constitui parecer jurídico**: Os resultados são apenas auxílio interno preliminar e **não substituem um parecer legal formal de FTO**.

## Documentação e licença

- Parâmetros e cabeçalhos CSV: [docs/configuration.md](docs/configuration.md)
- Textos de mercado: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Roteiro de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licença: [LICENSE](LICENSE)
