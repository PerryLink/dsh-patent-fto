<div align="center">

# dsh-patent-fto

**面向 DSH 的离线优先 BYOD 专利与 FTO 初步比对插件：内置《专利法》第 19 条保密审查门禁、中国三类专利分流、技术特征比对矩阵与审查员 X/Y 引文滚雪球**

> 适配 Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

**简体中文** · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 核心特性

- **《专利法》第 19 条保密审查门禁**：通过 `patent_fto_preflight_check` 核查中国境内未申请发明及保密审查状态，未获许可时强制阻断外发并引导走 `offline-byod` 模式。
- **离线 BYOD 专利批次导入**：通过 `patent_fto_analyze_byod` 直接解析本机导出的 PatSnap / IncoPat / Espacenet CSV 或 JSON 专利批次，技术方案不出本机。
- **三类专利分流与特征比对矩阵**：按发明、实用新型、外观设计三类专利规则生成字面/等同风险初步比对矩阵，并自动汇总审查员 X/Y 引文滚雪球线索。
- **可选受控 EPO OPS 子路径**：`dsh-patent-fto/epo-ops` 内置 `ART19_CONFIDENTIALITY_BLOCK`、每周 `3.5 GB` 配额上限与脱敏 CQL 构造。

## 快速开始

将插件安装到你的 DSH Profile：

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

在 DSH 对话中先调用 `patent_fto_preflight_check` 完成保密审查预检，再将技术特征列表与本机导出的专利 CSV/JSON 传入 `patent_fto_analyze_byod`。

## 工具清单

| 工具名称 | 权限边界 | 说明 |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | 本地只读 | 核查未申请中国发明与保密审查状态，判定 `offline-byod` 或 `external-ops` 允许边界 |
| `patent_fto_analyze_byod` | 本地只读 | 解析用户导入的专利 JSON 或 CSV，生成技术特征比对矩阵、三类专利分流与 X/Y 引文线索 |

## 配置说明

默认 BYOD 模式为零配置开箱即用（`cordis.patch.yml` 中 `config: {}`），无需 API Key，不发起网络请求。工具参数、支持的 CSV 表头与可选 `dsh-patent-fto/epo-ops` 子路径选项见 [docs/configuration.md](docs/configuration.md)。

## 安全与隔离边界

- **默认 `network:none` 与 `credentials:none`**：核心 BYOD 比对全程在本地离线完成，技术方案不上传第三方服务。
- **强制保密审查门禁**：无论离线预检还是可选 `epo-ops` 适配器，均优先执行第 19 条拦截检查。
- **非法律意见边界**：输出结果仅为研发立项或申请前的内部初步风险参考，**不构成正式 FTO 法律意见或专利代理师结论**。

## 更多文档与许可

- 参数、CSV 映射与子路径参考：[docs/configuration.md](docs/configuration.md)
- 市场展示文案：[docs/MARKET-zh.md](docs/MARKET-zh.md) · [docs/MARKET-en.md](docs/MARKET-en.md)
- 截图分镜与验收规范：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 许可协议：[LICENSE](LICENSE)
