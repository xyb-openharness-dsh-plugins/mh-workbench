# 开发需求与默认值 · 小温宝 HeatPal（恶性高热工作台）

> 无人值守开发窗口（2026-11-22）：不提问、不停等；以下默认值汇总进报告待追认。

## 一、范围

- 服务主体：已确诊恶性高热（MH，含七氟烷 `sevoflurane`、异氟烷 `isoflurane`、地氟烷 `desflurane`、安氟烷 `enflurane`、琥珀胆碱 `succinylcholine`、剧烈运动 `vigorous_exercise`、高温环境 `heat_exposure`、特发/未知 `idiopathic` 等 8 大诱发因素枚举）的幸存者本人与家庭照护者代记（易感儿童父母代记，见 `docs/USER-RESEARCH.md`）。
- 病程覆盖：术中暴发高代谢识别（咬肌强直、EtCO2 飙升、心动过速、高热峰值 T_MAX）—急救处置与特效解毒药注射用丹曲林钠抢救时间轴流水（首剂 2.5 mg/kg、累计剂量、灭菌注射用水配制）—ICU 重度横纹肌溶解与急性肾损伤监测（CK、Mb、K+、Lac、pH、Cr、尿量及酱油尿）—骨骼肌体外挛缩试验（IVCT / CHCT）活检与致病基因（*RYR1* / *CACNA1S* / *STAC3*）确诊—Larach 临床诊断客观评分体系照录—终身麻醉安全警示卡（绝对禁用挥发性吸入麻醉药与琥珀胆碱，首选全静脉麻醉 TIVA）；不含自动诊断与发病率预测。
- 一期场景：`docs/SCENARIOS.md` S1–S10。

## 二、四条不可让步（本仓落点）

1. **配置目录真入口**：顶栏「配置目录」优先调用 `bridge.uiWorkspace.pickDirectory()`，拿不到才降级 `showDirectoryPicker`；主目录本身 / 桌面 / 下载根目录 / tmp 在客户端与服务端双重硬拒；落点 `cordis.patch.yml` 的 `config.root: !!js dshHomePath('mh')` + `dsh/index.js` 真读 `config.root`，选完回显并持久化至 `app_setting`。
2. **临床试验四段齐全**：按 35 号实现建档（仅已确认字段）→ 检索（关键词/病理机制/状态/阶段/地区，按条件排、不掺分）→ 匹配（`pct = 符合 ÷ 已对照`、待确认按 0 计、四档分层、可对照 <2 不给百分数、证据链三态）→ 呈现/收藏（`saved_trial`，拒收零副作用）；卡头写清候选池口径（`research/mh/` 87 条真实记录，46 条直接相关）与快照日期（2026-11-22），`trialMatch` 返回全表计数 `total` 与 `honestyNote`。
3. **demo 之外可新建患者并写进 sqlite**：顶栏/侧栏档案级「新建我的档案」→ `POST /api/mh/subjects`（及 `/subjects` 别名兼容）→ `INSERT INTO subjects(..., is_demo=0)`；新建后立即切换、整页联动；多档案可列可切，会话与草稿按档案隔离；各类记录（`mh_events / rescue / lab / diagnostics / genetics / anesthesia / q / hospital / report / doc / feel / family`）与私密切换均走 API 落库，刷新仍在。
4. **模块完整性（MinerU 六部件零占位）**：接通路由、services（`dsh/index.js` 与独立形态同源）、UI（设置 MinerU tab 真表单 + 报告归档「导入解析」子页四步指南与候选核对表）、测试（`test/mineru.test.mjs` 四组 E2E）；全站零「表单为占位 / 未接入 MinerU」桩文案。

## 三、验收门禁

- 六件门禁（随 `npm run check`）：`check-data-dir` / `check-trial-chain` / `check-patient-create` / `check-trial-snapshot` / `check-trial-matching` / `check-placeholder-free`；每件 `--self-test` 必须能红。
- 面板契约：`node scripts/check-agent-pane-contract.mjs .`（含 `--self-test`）。
- 探针：`probe-disease-primer.mjs` · `probe-page-view.mjs`，且 `--self-test` 能红。
- 家族一致性：`npm run audit`（`check-conformance.mjs`）0 失败。

## 四、隐私三出口

私密行（`is_private=1` 或 `private: true`）在读模型与前端过滤函数层统一排除：看板摘要预览 / 导出 / AI 上下文三出口共用同一过滤函数；页面内显式标注「N 条中私密 M 条未计入」；更正保留历史版本标记。

## 五、可回退默认值

| # | 默认值项 | 取值 | 说明 |
| --- | --- | --- | --- |
| D-1 | 品牌名 | 小温宝 HeatPal（恶性高热工作台） | 十处版本/品牌位同步 |
| D-2 | 病种选择 | 恶性高热（MH · Malignant Hyperthermia） | 见 `docs/CLINICAL-DATA.md` |
| D-3 | 服务主体 | 已确诊暴发型 MH 生还者及已知 MHS 易感家庭照护者代记（儿童由父母代记） | 见 `docs/USER-RESEARCH.md` |
| D-4 | 视觉风格 | 治愈暖纸（healing-paper）+ 澄净冷青（clinical-sage）双向切换，支持护眼暗纸 | 原型保留风格切换与低照度畏光模式 |
| D-5 | MinerU 接入 | 六部件全链接通：密钥落 `~/.mh-workbench/mineru-token`（0600） | 本机抽取必过 E2E，云通道如实返回 |
| D-6 | 冻结基准日 | `2026-11-22` | 宿主态由 `/api/bootstrap` 注入 |
| D-7 | 医学阈值与适应证 | EtCO2、体温峰值 T_MAX、CK、Mb、K+、Lac、pH、Cr 阈值与 Larach 评分量表照录权威共识 | 只做信息整理，不作诊断与推荐 |
| D-8 | 对外发布冻结 | Release Notes 与 BACKLOG 存 `docs/release-draft/` | 按规范自动签认 |

## 六、来源与红线（K1–K6）

- **K1 不做诊断与鉴别推断**：不根据术中发热或肌强直自动判定患者是否确诊恶性高热，不推算复发率百分比。
- **K2 不做风险与预后机器评分**：不输出“术中致死率预测”，不自动计算患者器官衰竭概率。
- **K3 不推荐处方与调整用药剂量**：不推荐“立即追加推注丹曲林 XX 支”，不自动计算碱化补液与利尿方案，只记录医嘱原话与给药流水。
- **K4 真实来源证据**：国内指南共识（《86 个罕见病病种诊疗指南（2025 年版）》第 46 篇、中华医学会麻醉学分会共识）与国际指南（EMHG / MHAUS）优先，未取得原件如实声明。
- **K5 私密三出口代码级隔离**：患者经历生死抢救的心理创伤、照护自责等标私密后绝不进入看板摘要、导出文件与 AI 提示词。
- **K6 0 访谈 0 临床审核诚实声明**：在首页、疾病概要、README 与签认文档中显式标注。
