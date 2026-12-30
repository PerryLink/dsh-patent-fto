# dsh-patent-fto

[![npm version](https://img.shields.io/npm/v/dsh-patent-fto?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-patent-fto)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-patent-fto?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-patent-fto?ref=badge)

**离线优先 BYOD 专利与 FTO 初步比对助手——技术方案不出本机，先过保密审查门禁，再出特征比对矩阵与引文线索。**
*Offline-first BYOD Patent and FTO preliminary technical feature comparison matrix, CN 3-type patent routing, Art. 19 confidentiality gate, and examiner X/Y citation snowballing for DeepSeek Harness.*

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 社区插件，与 DeepSeek 官方无关 · 简体中文 | [English](README-en.md)
<!-- /automd:compat -->

> **法律与保密边界声明**：本插件默认 `network:none`，仅基于用户自带的离线专利导出批次（BYOD）生成**《初步技术特征比对矩阵（非正式法律意见）》**，**绝不构成正式 FTO（自由实施）法律意见或侵权鉴定结论**；在中国境内完成的未提交申请发明或实用新型，在通过国家知识产权局保密审查前，**严禁**将完整技术方案发送至境外或外部联网检索服务（《专利法》第 19 条、第 78 条）。

```sh
dsh plugin --profile web add dsh-patent-fto
```


### 装完后第一句试试

> 先用 `patent_fto_preflight_check` 确认保密审查状态，再用 `patent_fto_analyze_byod` 对本地导出的 `patents.csv` 生成初步技术特征比对矩阵。

## 简介

`dsh-patent-fto` 是面向 DeepSeek Harness 的离线优先专利检索分析与 FTO 初步特征比对插件。用户直接导入从智慧芽（PatSnap）、IncoPat、合享或 Espacenet 导出的 CSV/JSON 专利批次，在零外联条件下即可完成中国三类专利分流（发明 20 年 / 实用新型 10 年 + 评价报告 / 外观设计 15 年纯视觉隔离）、字面覆盖与等同风险初筛、禁止反悔原则与先用权核查清单生成，以及审查员 `X`/`Y` 类引文滚雪球追踪。如需外部检索，另提供显式 opt-in 的 `dsh-patent-fto/epo-ops` 适配器（前置第 19 条门禁 + 3.5 GB/周流量上限）。

## 快速上手

### 1. 安装插件

```sh
dsh plugin --profile web add dsh-patent-fto
```

### 2. 配置 profile（可选）

```yaml
- insert:
    - id: patent-fto
      name: dsh-patent-fto
```

### 3. 运行 60 秒本地自检

```sh
node scripts/verify-offline.mjs
node --test "test/*.test.mjs"
```

安装后在对话中直接试一句：`先用 patent_fto_preflight_check 确认保密审查状态，再用 patent_fto_analyze_byod 对本地导出的 patents.csv 做初步技术特征比对矩阵`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **《专利法》第 19/78 条前置保密审查门禁（`patent_fto_preflight_check`）**：对尚未向国知局提交申请且未通过保密审查的中国境内发明/实用新型，强制拦截外部联网模式并引导留在离线 BYOD 模式。
- **中国三类专利自动分流**：区分发明专利（20 年）、实用新型专利（10 年，自动提示核查《专利法》第 66 条第 2 款《专利权评价报告》）、外观设计专利（15 年，标记 `VISUAL_REVIEW_ONLY` 并拒绝文字权利要求强行拆解）。
- **初步技术特征比对矩阵（`patent_fto_analyze_byod`）**：支持 JSON 与主流数据库 CSV 导入，逐特征输出字面覆盖（`COVERED` / `PARTIAL` / `MISSING`）、等同侵权风险提示、禁止反悔/捐献原则核查清单及《专利法》第 75 条第 2 项先用权抗辩清单。
- **审查员 `X`/`Y` 引文滚雪球**：自动汇总对比文件中的 `X`/`Y` 类审查员引证，便于下一轮现有技术回溯。
- **可选 EPO OPS v3.2 适配器（`dsh-patent-fto/epo-ops`）**：独立子路径显式导入，内置关键词/IPC 脱敏 CQL 构造、第 19 条门禁阻断与 3.5 GB/周安全配额封顶（低于 EPO 4 GB/周免费上限）。

## 工作原理

1. 优先通过 `patent_fto_preflight_check` 确认发明归属与保密审查状态。
2. 通过 `patent_fto_analyze_byod` 导入本地离线专利批次与拆解后的核心技术特征，按专利类型分流并生成《初步技术特征比对矩阵（非正式法律意见）》（JSON + Markdown）。
3. 如需接入 EPO OPS，须由调用方显式导入 `dsh-patent-fto/epo-ops` 并注入受控 `transport`，默认主入口始终零网络依赖。

## 命令、工具与界面

| 入口 | 类型 | 网络权限 | 用途 |
|---|---|---|---|
| `patent_fto_preflight_check` | 模型工具 | `network:none` | 执行《专利法》第 19/78 条前置保密审查门禁 |
| `patent_fto_analyze_byod` | 模型工具 | `network:none` | 导入离线 JSON/CSV 专利批次，输出《初步技术特征比对矩阵（非正式法律意见）》与 X/Y 引文线索 |
| `dsh-patent-fto/core` | ESM 子路径导出 | `network:none` | 零宿主依赖核心引擎 |
| `dsh-patent-fto/epo-ops` | 可选子路径导出 | 显式 opt-in | 带前置保密门禁与 3.5 GB/周配额上限的 EPO OPS v3.2 适配器 |

## 配置

默认离线模式零配置、零 API Key；完整参数、CSV 列兼容表与 EPO OPS 适配器接口说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **默认纯离线（`network:none`）**：核心入口与 `lib/core.mjs` 均通过 `scripts/verify-offline.mjs`（静态扫描 + 运行时网络黑洞）双门禁验证。详情见 [SECURITY.md](SECURITY.md) 与 [PRIVACY.md](PRIVACY.md)。
- **不爬国知局网站**：v1 明确排除任何 CNIPA / `.gov.cn` 网页爬虫。
- **非正式法律意见**：特征覆盖度基于词元共现初筛，不能替代专利代理师的权利要求解释、审查档案精读与侵权法律意见书。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）。
- **Node.js**：`^24.22.3 || >=26.13.1`。
- **Cordis**：`@deepseek-ai/cordis ^4.0.5 || ~4.2.0-alpha.3`。
- **纯 ESM**：零运行时外部依赖，支持 Linux、macOS 与 Windows。

## 扩展与进阶

- **EPO OPS 外部检索对接**：导入 `createEpoOpsAdapter` 并传入企业代理或受控 `fetch` 传输函数，可自动获得脱敏 CQL 构造与 3.5 GB/周流量护栏，并将返回结果直接送入 `buildPreliminaryFtoMatrix`。

## FAQ

**为什么默认不联网直接搜专利？**
将尚未申请专利的中国境内技术方案直接发送到境外接口，可能触犯《专利法》第 19 条保密审查义务并带来商业秘密泄露风险；默认离线 BYOD 可在不外泄技术方案的前提下完成高质量初筛。

## 生态与协作

可与 `dsh-research-core`、`dsh-doc-anchor`、`dsh-mask` 组合使用，构成研发立项与上市前知识产权风险自查流水线。

## 开发与许可证

```sh
node scripts/verify-offline.mjs
node --test "test/*.test.mjs"
```

基于 [Apache-2.0](LICENSE) 许可证发布；变更记录见 [CHANGELOG.md](CHANGELOG.md)。
