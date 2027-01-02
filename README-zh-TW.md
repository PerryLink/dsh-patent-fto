<div align="center">

# dsh-patent-fto

**面向 DSH 的離線優先 BYOD 專利與 FTO 初步比對外掛：內建《專利法》第 19 條保密審查門禁、三類專利分流、技術特徵比對矩陣與審查員 X/Y 引文滾雪球**

> 適配 Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

[简体中文](README.md) · [English](README-en.md) · **繁體中文** · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 核心特性

- **《專利法》第 19 條保密審查門禁**：透過 `patent_fto_preflight_check` 核查未申請發明與保密審查狀態，未獲許可時阻斷外發並導向 `offline-byod`。
- **離線 BYOD 專利批次匯入**：透過 `patent_fto_analyze_byod` 解析本機匯出的 PatSnap / IncoPat / Espacenet CSV 或 JSON，技術方案不出本機。
- **三類專利分流與特徵比對矩陣**：產生字面／等同風險初步比對矩陣，並整理審查員 X/Y 引文滾雪球線索。
- **可選受控 EPO OPS 子路徑**：`dsh-patent-fto/epo-ops` 內建 `ART19_CONFIDENTIALITY_BLOCK`、每週 `3.5 GB` 上限與脫敏 CQL 查詢。

## 快速開始

將外掛安裝到你的 DSH Profile：

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

在 DSH 對話中先呼叫 `patent_fto_preflight_check`，再將技術特徵與本機專利 CSV/JSON 傳入 `patent_fto_analyze_byod`。

## 工具清單

| 工具名稱 | 權限邊界 | 說明 |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | 本機唯讀 | 核查未申請發明與保密審查狀態，判定 `offline-byod` 或 `external-ops` 邊界 |
| `patent_fto_analyze_byod` | 本機唯讀 | 解析本機專利 JSON 或 CSV，產出技術特徵比對矩陣與 X/Y 引文線索 |

## 配置說明

預設 BYOD 模式為零配置（`cordis.patch.yml` 為 `config: {}`），無需 API Key 且不發起網路請求。詳細參數與支援的 CSV 欄名請見 [docs/configuration.md](docs/configuration.md)。

## 安全與隔離邊界

- **預設 `network:none` 與 `credentials:none`**：核心比對完全離線，不上傳技術交底內容。
- **強制保密審查門禁**：離線預檢與可選 `epo-ops` 介面皆先執行第 19 條攔截檢查。
- **非法律意見邊界**：結果僅供內部研發立項初步參考，**不構成正式 FTO 法律意見**。

## 更多文檔與許可

- 參數與 CSV 對應參考：[docs/configuration.md](docs/configuration.md)
- 市場展示文案：[docs/MARKET-zh.md](docs/MARKET-zh.md) · [docs/MARKET-en.md](docs/MARKET-en.md)
- 截圖分鏡與驗收規範：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 授權條款：[LICENSE](LICENSE)
