/* 恶性高热（MH）工作台 · 初始数据模型（0001）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是记录，无 is_conclusion 列，读模型保证恒为"不是医生结论"）；
 *   2. 显式 null ≠ 0：未知日期、缺失值一律 NULL，不用空串冒充；
 *   3. 更正只新增版本，不覆盖（各事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（文档 / 候选 / 记录 / 指标分表存放）。
 *
 * 恶性高热数据层红线：
 *   A. 无判读列：全库不设 diagnosis / risk_level / severity_score / stage / 线序 / 疗效 类列；
 *      "体温激增速率"、"抢救延迟时间"、"Larach 临床评分"等派生值读时计算（读模型 / 前端），不落库。
 *   B. 恶性高热发作与抢救流水是第一实体：mh_events 一行=一次高代谢肌强直危象发作或围术期预警事件；
 *      rescue_events 一行=一次停药过度通气、丹曲林静注给药或物理降温纠酸里程碑。
 *   C. 化验与检查可比组 = stage + method + org：lab_results 不做跨阶段/跨组合并，分类不进趋势（category 只作分组展示键）。
 *
 * 迁移只增不改：本文件冻结后（sha256 见 freeze-contract.md），
 * 要加结构只能新增 0002_*.sql，改这里会被 check 拦下。
 *
 * 约定：
 *   - ORDER BY rowid 为稳定读序（家族契约）；
 *   - in_use 标记候选/记录是否被采用；
 *   - 分节标题进 section_titles 表；
 *   - is_private 缺省 0；读模型默认不过滤，三出口（看板摘要/导出/AI 上下文）必须显式过滤 is_private=1。
 */

/* ---------- 档案级（2） ---------- */

CREATE TABLE subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT,
  meta          TEXT,            -- 侧栏第二行（标签 · 阶段）
  headline      TEXT,            -- 看板顶部一句事实摘要
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡顺序
  created_on    TEXT,
  is_demo       INTEGER DEFAULT 0
);

/* 分节标题：key 与读模型 section 键一一对应；某档案没有这一节就不写行 */
CREATE TABLE section_titles (
  profile_key TEXT,
  key         TEXT,
  title       TEXT,
  ord         INTEGER,
  PRIMARY KEY (profile_key, key)
);

/* ---------- 指标（3） ---------- */

/* 指标目录：分类只作分组展示键，不进趋势（skeletal_muscle / hypermetabolism / electrolytes_acidbase / respiratory_renal） */
CREATE TABLE metric_defs (
  key         TEXT PRIMARY KEY,
  title       TEXT,
  category    TEXT,              -- 展示分组键
  unit        TEXT,
  color       TEXT,
  ord         INTEGER
);

/* 化验与监测结果：不做跨组合并 */
CREATE TABLE lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- 未知则 NULL
  value         REAL,
  value_text    TEXT,            -- 文本型结果（如描述），与 value 二选一
  unit          TEXT,
  method        TEXT,            -- 床旁血气 / 生化免疫分析 / 呼气末二氧化碳监测 / 核心体温监测 …
  org           TEXT,            -- 机构或「自录」
  report_id     TEXT,            -- 同一报告的多次修订同 ID
  is_private    INTEGER DEFAULT 0,
  note          TEXT,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER
);

/* 指标分组标题（指标页与一图秀共用同一目录，组名/顺序/项数一致） */
CREATE TABLE metric_group_titles (
  profile_key TEXT,
  category    TEXT,
  title       TEXT,
  ord         INTEGER,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 通用（7） ---------- */

/* 报告登记（原件状态四态：原件已登记/官方入口/未取得原件/仅题录） */
CREATE TABLE reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  report_key    TEXT,            -- 同一报告历次修订同 key
  title         TEXT NOT NULL,
  kind          TEXT,            -- 急诊血气分析 / 术中监护流水 / 肌活检病理 / 基因筛查报告 / 术后生化
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 关键描述【照录】，不做判读
  is_private    INTEGER DEFAULT 0,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

/* 就医信息：就诊医院逐条卡 */
CREATE TABLE hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,            -- 电话或「出处引用」
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

/* 复诊问题清单 */
CREATE TABLE visit_questions (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  question      TEXT NOT NULL,
  added_on      TEXT,
  answered_on   TEXT,            -- NULL=待问
  is_private    INTEGER DEFAULT 0,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER
);

/* 心理与家庭：感受 / 家人支持事项（author=本人/家属；只记录不评估，无评分列） */
CREATE TABLE mind_notes (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  kind          TEXT NOT NULL,   -- feel / family
  noted_on      TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER DEFAULT 0,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER
);

/* 看法（患者/家属视角记录，恒不为结论） */
CREATE TABLE viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  scope         TEXT,            -- 关联的 section 键
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER DEFAULT 0,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER
);

/* 文档（资料库登记） */
CREATE TABLE documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER DEFAULT 0,
  created_on    TEXT
);

/* 日常用药与备用药（注射用丹曲林钠备药、口服抗痉挛药等；剂量频次写进原文） */
CREATE TABLE meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 病种专属（4） ---------- */

/* 恶性高热发作与先兆事件（第一实体）：客观事实记录，不作严重度评分 */
CREATE TABLE mh_events (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL,
  start_date          TEXT NOT NULL,
  end_date            TEXT,            -- NULL = 发作持续中或随访中
  trigger_type        TEXT,            -- sevoflurane / isoflurane / desflurane / enflurane / succinylcholine / vigorous_exercise / heat_exposure / idiopathic
  initial_sign        TEXT,            -- 咬肌痉挛 / 呼气末二氧化碳骤升 / 心动过速 / 肌肉强直 / 高热
  peak_temp           REAL,            -- 记录体温峰值（℃）
  peak_etco2          REAL,            -- 记录最高 EtCO2（mmHg）
  note                TEXT,            -- 经过记录【照录】，界面不生成
  is_private          INTEGER DEFAULT 0,
  ver                 INTEGER DEFAULT 1,
  superseded_by       INTEGER,
  created_on          TEXT
);

/* 急救处置与丹曲林流水：kind = 停药纯氧 / 首剂丹曲林 / 追加丹曲林 / 物理降温 / 纠酸降钾 / ICU维持 */
CREATE TABLE rescue_events (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL,
  event_date          TEXT NOT NULL,
  kind                TEXT NOT NULL,
  drug_name           TEXT NOT NULL,
  dose_text           TEXT,            -- 给药剂量与频次原文照录（mg 或 mg/kg）
  solvent_text        TEXT,            -- 溶媒（灭菌注射用水等）
  delay_minutes       INTEGER,         -- 距发作首剂延迟分钟数（客观记录值）
  note                TEXT,
  is_private          INTEGER DEFAULT 0,
  ver                 INTEGER DEFAULT 1,
  superseded_by       INTEGER,
  mh_event_id         INTEGER REFERENCES mh_events(id)
);

/* 骨骼肌体外挛缩试验与致病基因里程碑：客观结果记录，不做治疗建议 */
CREATE TABLE contracture_tests (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL,
  milestone_name        TEXT NOT NULL,   -- 股外侧肌活检 / IVCT咖啡因试验 / IVCT氟烷试验 / CHCT试验 / 基因筛查
  milestone_date        TEXT NOT NULL,
  test_type             TEXT,            -- IVCT / CHCT / GENETIC
  biopsy_site           TEXT,            -- 股外侧肌
  caffeine_tension      REAL,            -- 肌张力增量 (g)
  halothane_tension     REAL,            -- 肌张力增量 (g)
  gene_variant          TEXT,            -- RYR1 / CACNA1S / STAC3 位点
  note                  TEXT,
  is_private            INTEGER DEFAULT 0,
  ver                   INTEGER DEFAULT 1,
  superseded_by         INTEGER,
  created_on            TEXT
);

/* 确诊事实表（key-value，原文照录；不含分期/线序/危险度） */
CREATE TABLE profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  fact_key      TEXT NOT NULL,   -- 起病诱因 / 术中表现 / 麻醉药品 / 活检机构 / 基因报告 / 就诊医院 / 医生行动计划原话 …
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  ver           INTEGER DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

/* ---------- 导入（3） ---------- */

CREATE TABLE import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL,
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,   -- lab_results / reports / mh_events …
  payload       TEXT NOT NULL,   -- JSON
  in_use        INTEGER DEFAULT 0,  -- 核对采用才置 1；未采用候选不进事实层
  is_private    INTEGER DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

/* 读序索引（ORDER BY rowid 契约的补充索引，不改变语义） */
CREATE INDEX idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX idx_mh_profile ON mh_events(profile_key, start_date);
CREATE INDEX idx_rescue_profile ON rescue_events(profile_key, event_date);
CREATE INDEX idx_contracture_profile ON contracture_tests(profile_key, milestone_date);
