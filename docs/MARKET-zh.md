# 专利与 FTO 助手（`dsh-patent-fto`）

> **离线优先 BYOD · 《专利法》第 19 条保密审查门禁 · 技术特征比对矩阵与 X/Y 引文滚雪球**

`dsh-patent-fto` 为 DeepSeek Harness（DSH）提供离线优先的专利与自由实施（FTO）初步技术特征比对工具。支持直接导入本机导出的 PatSnap / IncoPat / Espacenet CSV 或 JSON 专利批次，在技术方案不出本机的前提下执行保密审查预检、中国三类专利分流、字面/等同风险特征矩阵生成与审查员 X/Y 引文滚雪球。

## 解决什么问题

- **未申请发明外发泄密风险**：通过 `patent_fto_preflight_check` 强制校验《专利法》第 19 条保密审查门禁，阻断未获保密审查许可的中国境内未申请发明流向外部接口。
- **FTO 初步排查耗时且缺结构**：通过 `patent_fto_analyze_byod` 将技术特征与独立权利要求逐项比对，自动适配三类专利规则并汇总审查员 X/Y 引文线索。
- **可选外部检索预算可控**：若开发者按需调用 `dsh-patent-fto/epo-ops` 子路径，内置 `ART19_CONFIDENTIALITY_BLOCK`、每周 `3.5 GB` 硬上限及脱敏 CQL 查询构造。

## 核心能力（2 个工具 + 可选子路径）

1. `patent_fto_preflight_check`（本地只读）：核查是否为中国境内未申请发明及保密审查状态，确定允许的运行模式（`offline-byod` / `external-ops`）。
2. `patent_fto_analyze_byod`（本地只读）：读取用户提供的 `patents` JSON 或导出 `csvText`，输出技术特征比对矩阵、三类专利分流与 X/Y 引文滚雪球清单。
3. `dsh-patent-fto/epo-ops`（可选编程子路径）：面向开发者的受控 EPO OPS 适配器。

## 安全与非法律意见边界

- **默认 `network:none` 与 `credentials:none`**：核心 BYOD 流程完全离线，无需 API Key，不上传技术方案。
- **非法律意见声明**：输出结果仅为研发立项与检索阶段的内部初步参考，**不构成正式 FTO 法律意见或专利律师检索结论**。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

完整参数与 CSV 字段映射见 [configuration.md](configuration.md)。
