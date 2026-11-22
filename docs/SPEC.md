# 项目规格 · 小温宝 HeatPal（恶性高热 MH 工作台）v0.1

状态：无人值守草案（0 访谈 · 0 临床审核）；确认人/日期：待晨审追认。

## 服务主体与价值

已确诊恶性高热（Malignant Hyperthermia, MH，涵盖 8 大诱发因素枚举：七氟烷 `sevoflurane`、异氟烷 `isoflurane`、地氟烷 `desflurane`、安氟烷 `enflurane`、琥珀胆碱 `succinylcholine`、剧烈运动 `vigorous_exercise`、高温环境 `heat_exposure`、特发/未知 `idiopathic`）的患者本人与家庭照护者代记（易感儿童由父母代记）：将散落的术中高代谢与暴发先兆（咬肌痉挛 MMR、EtCO2 进行性飙升、心动过速、体温峰值 T_MAX）、急救处置与特效解毒药注射用丹曲林钠给药流水（给药延迟、首剂 2.5 mg/kg、累计剂量、灭菌注射用水配制）、横纹肌溶解与急性肾损伤监测（肌酸激酶 CK、血清肌红蛋白 Mb、动脉血钾 K+、动脉血乳酸 Lac、动脉血气 pH、血清肌酐 Cr、尿量与酱油色尿）、骨骼肌体外挛缩试验（IVCT / CHCT）活检结果、致病基因突变（*RYR1* / *CACNA1S* / *STAC3*）与家系遗传排查、Larach 临床诊断评分量表客观赋分、终身麻醉安全警示卡（绝对禁用挥发性吸入麻醉与琥珀胆碱，首选全静脉麻醉 TIVA）与随诊就医备忘整理为结构化、可追溯、防混淆的医学数字工作台。在术前面诊或门诊复查时 30 秒向麻醉医生说清发作史、丹曲林抢救史、基因突变与禁用药品。全程坚决不出现任何“发病概率预测/自动下达调药处方/代替医生诊断”等算法干预结论。

## 参考基准（WORKBENCH-DEV-CHECKLIST §1）

- **主视觉母题**：「治愈暖纸 Healing Paper」（主基调：温润纸色系搭配守护暖意），并支持「澄净冷青 Clinical Sage」、晨曦大字与病房低照度护眼暗纸（Paper Twilight）。为高热急救脱险后伴随畏光或中枢疲乏患者提供低刺激高对比柔和模式。
- **结构与交互基准**：
  - 首页 Hero 与疾病概要（Disease Primer）顶栏双入口。
  - 4 组 8 项 194px 定高 3D 翻转卡（最近值、参考区间、变动方向、最近 3 次趋势迷你图、检测机构与阶段 stage 分轨）。
  - 高代谢与急救时间轴看板：直观呈现术中诱导给药、EtCO2 飙升、丹曲林推注、体温回落与 CK 峰值演变。
  - 一图秀（OneChart）：对齐高保真渲染规范（单调三次平滑样条 `smoothPath`、梯度节点、立体白色描边、悬浮 `.chart-tip` 提示、4 条网格刻度线），单点不连线，跨阶段（急危期/ICU复苏期/随访期）、跨方法、跨医院自动断开。
  - 32 号折叠卡：`rescue_events` 丹曲林与急救全周期卡、IVCT/CHCT 肌肉活检卡、终身麻醉安全警示折叠卡。
  - 视口锁高与右侧原生 AI 面板 35% 布局（遵循 9 条契约）。
  - 原型保留 `SHOW_STYLE_PICKER = true` 供动态风格切换演示。

## 页面与数据

- **一级 9 页 / 二级 21 叶子**（路由清单见 `docs/07-INTERACTIVE-DESIGN.md` 与交互原型）：
  1. 速览 `dash`（`summary` / `stage`）
  2. 核心化验与监测 `labs`（`cards` / `onechart` / `table`）
  3. 急救与丹曲林流水 `rescue`（`dantrolene` / `timeline` / `cooling`）
  4. 体外肌挛缩与基因 `diagnostics`（`ivct_chct` / `genetics` / `larach`）
  5. 肌肉损伤与肾功能 `rhabdo`（`ck_mb` / `renal_aki` / `urine`）
  6. 麻醉安全与警示卡 `anesthesia`（`alert_card` / `safe_agents` / `family_tree`）
  7. 就诊准备 `visits`（`questions` / `checklist` / `hospitals`）
  8. 报告归档 `reports`（`list` / `mineru` / `docs`）
  9. 临床研究 `clinical`（`match` / `search` / `saved`）
- **数据模型**：
  `subjects`（含 `is_demo` 标记与 8 项诱发因素枚举）+ `lab_results`（四组 8 项专属建模，含 `stage` 字段）+ `mh_events`（急性诱发/高代谢/体温飙升事件）+ `rescue_events`（丹曲林给药、过度通气、物理降温、纠酸降钾）+ `contracture_tests`（IVCT/CHCT 骨骼肌体外挛缩试验）+ `genetics`（*RYR1* / *CACNA1S* 致病变异）+ `anesthesia_alerts`（终身禁用药与安全麻醉方案）+ `visit_questions` + `hospitals` + `reports` + `documents` + `mind_notes` + `profile_facts` + 导入三表（`import_batches` / `import_candidates` / `import_conflicts`）+ `saved_trials` + `app_setting`；19 张业务表规范冻结，判读列 0；派生值全在读时动态计算。
- **演示数据两套**（`prototypes/v0.2/demo-data.js` 唯一源）：
  - **A 套（术中七氟烷+琥珀胆碱诱发暴发型 MH，丹曲林急救生还，ICU 横纹肌溶解恢复期）**：男性 28 岁，骨科择期手术全麻诱导接触七氟烷与琥珀胆碱（诱发因素：`sevoflurane` + `succinylcholine`），术中 15 分钟突发咬肌强直、呼气末 CO2 进行性飙升至 82 mmHg、体温峰值 T_MAX 41.5℃、心率 165 bpm、动脉血气 pH 7.10、动脉血乳酸 Lac 9.2 mmol/L、动脉血钾 K+ 6.4 mmol/L。紧急停用吸入麻醉，纯氧过度通气，立即静脉推注注射用丹曲林钠首剂 2.5 mg/kg（175mg 溶于灭菌注射用水），15 分钟内追加推注累计达 450mg，联合冰盐水灌洗降温。术后转入重症监护室（ICU），CK 峰值达 145,000 U/L，血清肌红蛋白 Mb 达 12,500 μg/L，肉眼酱油色尿，肌酐 Cr 升至 220 μmol/L。经大剂量补液水化、碳酸氢钠碱化尿液及利尿治疗，目前处于 ICU 恢复期第 3 天，体温稳定在 36.8℃，CK 回落至 18,000 U/L，肌酐稳定，已建立终身安全警示。
  - **B 套（母系亲属术中猝死家族史，基因检测确诊 *RYR1* 致病突变阳性，拟择期手术 MHS 易感患者麻醉安全建档）**：女性 35 岁，因亲生母亲在全麻胆囊切除术中发生恶性高热猝死，接受医学遗传学排查，外显子测序检出 *RYR1* 基因杂合错义变异 c.1021G>A (p.Arg341Cys)（致病性：Pathogenic），确诊为恶性高热易感性（MHS，病因：`idiopathic` 遗传易感）。近期拟行择期妇科微创手术，目前处于术前随访期，CK（120 U/L）、Mb（28 μg/L）、Cr（65 μmol/L）等指标全部在正常基线范围。工作台为其建立核心档案：生成「MHS 终身麻醉安全警示卡」，严格排除一切吸入麻醉与琥珀胆碱，制定丙泊酚全静脉麻醉（TIVA）与非去极化肌松药安全方案，并完成直系亲属家系筛查登记。

## 关键口径

- **核心化验与监测四组 8 项**：
  - `skeletal_muscle`（骨骼肌损伤与横纹肌溶解）：CK（肌酸激酶，U/L，50~310）、Mb（血清肌红蛋白，μg/L，0~70）。
  - `hypermetabolism`（高代谢与体温恶性飙升）：T_MAX（体温峰值，℃，36.3~37.2）、EtCO2（呼气末二氧化碳分压，mmHg，35~45）。
  - `electrolytes_acidbase`（电解质与内环境酸中毒）：K+（动脉血钾，mmol/L，3.5~5.0）、Lac（动脉血乳酸，mmol/L，0.5~2.0）。
  - `respiratory_renal`（呼吸循环与靶器官肾功能）：pH（动脉血气 pH，无量纲，7.35~7.45）、Cr（血清肌酐，μmol/L，44~106）。
- **可比组原则**：`stage + method + org + unit`，病程阶段绝对隔离，不同检测方法与样本绝不合并不连线。
- **高代谢与急危报警防线**：EtCO2 > 55 mmHg 或 T_MAX ≥ 38.5℃ 输出客观高代谢事实黄色提示；EtCO2 ≥ 75 mmHg、T_MAX ≥ 40.0℃、K+ ≥ 6.0 mmol/L 或 Cr ≥ 200 μmol/L 触发极危危象排查警示（附带急救处置原则事实文字，无处方生成）。
- **私密三出口过滤**：看板摘要、档案导出、AI 面板上下文共用同一代码级过滤函数，私密记录绝不流出。
- **临床试验四段（35 号标准）**：
  1. 建档：仅已确认入库的真实字段参与匹配。
  2. 检索：按关键词/诱发机制/状态/阶段/地区筛选，无任何主观掺分（0 个 `%`）。真实快照收录于 `research/mh/` 四件套（87 条总记录，46 条直接相关）。
  3. 匹配：`pct = 符合 ÷ 已对照`，待确认按 0 计算，已对照 <2 不出百分数，严格四档分层与诚实三态证据链。
  4. 呈现与收藏：完整字段卡片、外链三步兜底（新标签打开 / 复制链接 / 扫码）与无副作用本地收藏。
- **MinerU 六部件闭环（18 号标准）**：
  1. 密钥 `0600` 落盘 + 后 4 位掩码回显。
  2. 导入登记。
  3. 本机抽取 E2E + 云链真实实现。
  4. 候选 `in_use=0`。
  5. 勾选核对入库 + 重复进 `import_conflicts`。
  6. 状态回显与四步接入指引。
