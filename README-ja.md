<div align="center">

# dsh-patent-fto

**DSH 向けオフライン優先 BYOD 特許・FTO 予備比較プラグイン：第 19 条秘密保持審査ゲート、中国 3 種特許ルーティング、技術特徴比較マトリクス、審査官 X/Y 引用スノーボーリングを提供**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` 対応 · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · **日本語** · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 主な機能

- **第 19 条秘密保持審査ゲート**：`patent_fto_preflight_check` により未出願発明と審査完了状況を確認し、未承認時は外部照会を遮断して `offline-byod` へ誘導します。
- **オフライン BYOD 特許バッチ解析**：`patent_fto_analyze_byod` で PatSnap / IncoPat / Espacenet のローカル CSV/JSON を読み込み、技術案を端末外へ出しません。
- **3 種特許ルーティングと特徴マトリクス**：文言／均等リスクの予備マトリクスと審査官 X/Y 引用の手掛かりを整理します。
- **任意 EPO OPS サブパス**：`dsh-patent-fto/epo-ops` は `ART19_CONFIDENTIALITY_BLOCK`、週 `3.5 GB` 上限、匿名化 CQL を強制します。

## クイックスタート

DSH プロファイルにプラグインをインストールします：

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

DSH セッションで `patent_fto_preflight_check` を実行後、`technicalFeatures` とローカル特許 CSV/JSON を `patent_fto_analyze_byod` へ渡します。

## ツール一覧

| ツール名 | 権限境界 | 説明 |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | ローカル読み取り専用 | 未出願発明と秘密保持審査状況を確認し `offline-byod` / `external-ops` を判定 |
| `patent_fto_analyze_byod` | ローカル読み取り専用 | ローカル特許 JSON/CSV を解析し予備特徴マトリクスと X/Y 引用手掛かりを生成 |

## 設定

標準の BYOD モードはゼロ設定（`cordis.patch.yml` で `config: {}`）で、API キーやネットワーク通信は不要です。詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティと分離

- **標準で `network:none`・`credentials:none`**：中核処理は完全オフラインで動作し、技術情報を外部送信しません。
- **秘密保持審査ゲート**：事前検査および任意 `epo-ops` アダプタ双方で第 19 条ブロックを適用します。
- **法的助言ではない旨の境界**：出力は社内検討用の予備参考情報であり、**正式な FTO 法的鑑定ではありません**。

## ドキュメントとライセンス

- パラメータ・CSV 仕様：[docs/configuration.md](docs/configuration.md)
- マーケット掲載文：[docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- スクリーンショット構成案：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- ライセンス：[LICENSE](LICENSE)
