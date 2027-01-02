# `dsh-patent-fto` 截图分镜与本机实拍计划

> **状态**：分镜草案已就绪（待本机实拍）。在真实 `1440×900` PNG 落盘前，11 语 README 严禁嵌入占位 `<img>`。

## 实拍归档路径（`C:\dshcap\`）

- 输出目录：`C:\dshcap\dsh-patent-fto\`
- 分辨率与格式：`1440×900` PNG（仅使用仓库 `fixtures/` 内的脱敏合成专利样本，严禁包含真实未公开技术交底书）

## 3 幕核心分镜

| 序号 | 目标文件名 | 场景与镜头焦点 | 脱敏与验收要点 |
| :---: | :--- | :--- | :--- |
| 01 | `01-art19-preflight-gate.png` | 在 DSH 对话中调用 `patent_fto_preflight_check`，展示未申请发明在未通过保密审查时的拦截提示与 `offline-byod` 引导 | 明确可见《专利法》第 19 条门禁与离线模式提示 |
| 02 | `02-byod-feature-matrix.png` | 调用 `patent_fto_analyze_byod` 导入合成专利 CSV，展示技术特征比对矩阵、三类专利分流与审查员 X/Y 引文滚雪球线索 | 仅使用合成专利号与脱敏申请人名；明确展示“非法律意见”声明 |
| 03 | `03-offline-zero-config.png` | 展示插件详情页的 `network:none` / `credentials:none` 权限声明与零必填配置状态（`config: {}`） | 确认无外部凭据或真实业务数据泄露 |
