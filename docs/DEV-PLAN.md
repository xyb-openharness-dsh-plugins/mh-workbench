# 开发计划 · 小温宝 HeatPal（恶性高热工作台 · M0–M9）

## 认领与选择理由

- **病种定位**：恶性高热（Malignant Hyperthermia, MH），已列入国家卫生健康委等六部门《第二批罕见病目录》（2023 年，序号 46）及《86 个罕见病病种诊疗指南（2025 年版）》第 46 篇。
- **选择理由**：
  1. MH 是由挥发性吸入麻醉药或去极化肌松药（琥珀胆碱）诱发的常染色体显性遗传性骨骼肌超强高代谢危象，主要与 `RYR1`、`CACNA1S`、`STAC3` 致病突变相关；
  2. 临床核心痛点在于「术中暴发高代谢与急剧温升、术后横纹肌溶解与急性肾损伤随访、家系易感者终身麻醉避险与丹曲林备药核查」；
  3. 随访数据围绕四组 8 项指标（肌酸激酶 CK、肌红蛋白 Mb、体温峰值 T_MAX、呼气末二氧化碳 EtCO2、动脉血钾 K_VAL、动脉血乳酸 Lac、动脉血气 pH PH_VAL、血清肌酐 Cr）展开，高度结构化；
  4. 危象发作流水（`mh_events`）、丹曲林钠抢救流水（`rescue_events`）、体外咖啡因-氟烷骨骼肌挛缩试验（`contracture_tests`）是其独特业务线，与已有罕见病工作台差异化明确。
- **样板与底本**：
  - 视觉与设计系统：治愈暖纸（healing-paper）母题，对齐小粉宝曲线与节点高保真规范；
  - 临床试验快照：`research/mh/` 四件套实测（87 条试验，46 条直接相关）；
  - 全链工程底本：原生 AI 对话面板 9 条契约与六道不可让步门禁。

## 里程碑推进表（M0–M9）

| 里程碑 | 目标与交付物 | 验收标准 | 闸口 |
| --- | --- | --- | --- |
| M0 骨架 | 仓工程初始化、`cordis.patch.yml` 补 `config.root: !!js dshHomePath('mh')` + 基础契约 | 文件齐备、无跨仓残留病种名 | — |
| M1 调研与 SPEC | 10 主题医学约束、用户研究、家族对比与 `DIFF-MATRIX.md` | 重名率实测数（0% ≤ 70%）、K1–K6 红线落文档 | G1 |
| M2 原型 | `prototypes/v0.2/` 八件套（两套合成档案 A/B、核心指标翻转卡、危象抢救时间轴、35 号临床试验三子页、疾病概要三件套、风格预览） | 探针全绿、`check-probe-coverage` 22 条叶子全覆盖 | G2 |
| M3 数据模型 | `schema/0001_initial.sql` (19表严格0判读列) + `0002_app_setting.sql` + `freeze-contract.md`（sha256 账本） | `check-schema-words` 0 命中、迁移单测全过 | G3 |
| M4 临床库 | `research/mh/` 四件套（87 条试验，46 条直接相关） | `manifest = jsonl = sqlite` 三方计数一致、`check-trial-snapshot` PASS | — |
| M5 开发版 | `dsh/` 服务层 + `src/client.js` → `lib/client.js`（原生 AI 面板九条契约）+ `migrate-public.mjs` + 单测全套 | 六件门禁全 exit 0、`npm run check` / `npm test` / `npm run audit` 全绿 | V1 |
| M6 打包与装机 | `npm pack` 生成 `release/xyb-community-mh-workbench-0.1.0.tgz` 并装入 DSH Desktop `profiles/web` | `check-profile --only mh` 1/1、`verify-desktop-load` exit 0 | V2/V3 |
| M7/M8 发布草稿 | `docs/release-draft/` 三件套（RELEASE-NOTES、M7-M8-草稿、BACKLOG-PR-STEPS） | 冻结待晨审授权 | — |
