/* 演示数据（唯一源）· 两组合成档案（恶性高热 MH · 小温宝 HeatPal）
 * A：青年全麻术中突发暴发型恶性高热急性抢救期、高热与呼气末二氧化碳急骤升高；
 * B：既往恶性高热幸存者平稳期、家系 RYR1 突变筛查与随访记录丰富。
 * 全部为合成示例，不冒充真实病历；页面不写死数字，一切从这里读。
 * 指标目录（唯一源）：CK/Mb 归 muscle_enzyme，T_MAX/EtCO2 归 vitals_gas，
 * K_VAL/Lac 归 acid_base_elec，PH_VAL/Cr 归 renal_metabolism。
 * 本文件只放数据，不放逻辑；TODAY 冻结为 2026-11-22。
 */
window.DEMO_DATA = {
  TODAY: '2026-11-22',
  metricDefs: [
    { key: 'CK', db: 'ck', title: '肌酸激酶（CK）', category: 'muscle_enzyme', unit: 'U/L', color: '#b03a2e', ord: 0 },
    { key: 'Mb', db: 'mb', title: '血清肌红蛋白（Mb）', category: 'muscle_enzyme', unit: 'ng/mL', color: '#c0392b', ord: 1 },
    { key: 'T_MAX', db: 't_max', title: '监测体温峰值（T_MAX）', category: 'vitals_gas', unit: '℃', color: '#d97706', ord: 2 },
    { key: 'EtCO2', db: 'etco2', title: '呼气末二氧化碳（EtCO2）', category: 'vitals_gas', unit: 'mmHg', color: '#8a5a44', ord: 3 },
    { key: 'K_VAL', db: 'k_val', title: '动脉血钾浓度（K+）', category: 'acid_base_elec', unit: 'mmol/L', color: '#1f6f8b', ord: 4 },
    { key: 'Lac', db: 'lac', title: '动脉血乳酸（Lac）', category: 'acid_base_elec', unit: 'mmol/L', color: '#6b5b95', ord: 5 },
    { key: 'PH_VAL', db: 'ph_val', title: '动脉血气酸碱度（pH）', category: 'renal_metabolism', unit: 'pH', color: '#2e7d5b', ord: 6 },
    { key: 'Cr', db: 'cr', title: '血清肌酐（Cr）', category: 'renal_metabolism', unit: 'μmol/L', color: '#1f5f5b', ord: 7 }
  ],
  metricGroups: [
    { key: 'muscle_enzyme', title: '骨骼肌损害与横纹肌溶解（危象标志物）', items: ['CK', 'Mb'] },
    { key: 'vitals_gas', title: '高代谢危象与生命体征监测（核心预警）', items: ['T_MAX', 'EtCO2'] },
    { key: 'acid_base_elec', title: '动脉血气与电解质内环境（酸中毒/高钾）', items: ['K_VAL', 'Lac'] },
    { key: 'renal_metabolism', title: '酸碱平衡与肾代谢损伤防护（肌红蛋白尿肾损）', items: ['PH_VAL', 'Cr'] }
  ],
  snapshotMeta: { count: 10, date: '2026-11-22', kind: '本地样例池（正式快照已采集：87 条 / 相关 46 条，见 research/mh）', snapshot: 87, relevant: 46 },
  trialsDemo: [
    { recordId: 'mh-01', registryNumbers: [{ registry: '登记号', value: 'CTR20180972（快照对账）' }], title: '注射用丹曲林钠比较药动学试验', studyType: '介入性', phase: 'I期', region: '中国', pathology: '需恶性高热解救或药动学监测记录', status: '招募中', sortDate: '2024-05-18', source: '快照池', statusNote: '登记状态，未核实', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'mh-02', registryNumbers: [{ registry: '登记号', value: 'CTR20200745（快照对账）' }], title: '丹曲林钠胶囊在健康受试者空腹状态下的生物等效性试验', studyType: '介入性', phase: 'I期', region: '中国', pathology: '需丹曲林治疗史或生物等效性评估记录', status: '招募中', sortDate: '2024-08-10', source: '快照池', statusNote: '登记状态，未核实', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'mh-03', registryNumbers: [{ registry: '登记号', value: 'CTR20202211（快照对账）' }], title: '丹曲林钠胶囊餐后状态下的生物等效性试验', studyType: '介入性', phase: 'I期', region: '中国', pathology: '需恶性高热高危易感者口服丹曲林用药记录', status: '已完成', sortDate: '2024-11-15', source: '快照池', statusNote: '登记状态，未核实', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'mh-04', registryNumbers: [{ registry: '登记号', value: 'ACTRN12619001260112（快照对账）' }], title: 'Assessing Calcium flux in single muscle fibres in response to halothane and caffeine to diagnose Malignant Hyperthermia', studyType: '观察性', phase: '不适用（诊断研究）', region: '澳大利亚', pathology: '需氟烷咖啡因骨骼肌体外收缩试验(CHCT/IVCT)或RYR1变异记录', status: '招募中', sortDate: '2025-02-20', source: '快照池', statusNote: '登记状态，未核实', sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=ACTRN12619001260112' },
    { recordId: 'mh-05', registryNumbers: [{ registry: '登记号', value: 'ACTRN12619000730101（快照对账）' }], title: 'Antiarrhythmic properties and safety of phenytoin or dantrolene in patients with cardiomyopathy', studyType: '介入性', phase: 'II期', region: '多国', pathology: '需丹曲林用药安全性与心肌细胞钙释放记录', status: '招募中', sortDate: '2025-06-12', source: '快照池', statusNote: '登记状态，未核实', sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=ACTRN12619000730101' },
    { recordId: 'mh-06', registryNumbers: [{ registry: '登记号', value: 'EUCTR2015-001087-32（快照对账）' }], title: 'Safety and efficacy of intravenous Ryanodex (dantrolene sodium) in exertional heat stroke and malignant hyperthermia', studyType: '介入性', phase: 'III期', region: '欧洲', pathology: '需暴发性体温升高与丹曲林静脉注射记录', status: '已完成', sortDate: '2023-10-05', source: '快照池', statusNote: '登记状态，未核实', sourceUrl: 'https://trialsearch.who.int/' },
    { recordId: 'mh-07', registryNumbers: [{ registry: '登记号', value: 'NCT00004481（快照对账）' }], title: 'Genetics of Malignant Hyperthermia Susceptibility and Central Core Disease', studyType: '观察性', phase: '不适用（遗传队列）', region: '美国', pathology: '需RYR1或CACNA1S致病性变异家族史记录', status: '招募中', sortDate: '2025-09-01', source: '快照池', statusNote: '登记状态，未核实', sourceUrl: 'https://clinicaltrials.gov/' },
    { recordId: 'mh-08', registryNumbers: [{ registry: '登记号', value: 'JPRN-UMIN000035120（快照对账）' }], title: 'Nationwide registry and outcome survey of malignant hyperthermia during general anesthesia', studyType: '观察性', phase: '不适用（登记注册）', region: '日本', pathology: '需吸入麻醉或琥珀胆碱诱发恶性高热抢救记录', status: '已完成', sortDate: '2025-10-18', source: '快照池', statusNote: '登记状态，未核实', sourceUrl: 'https://trialsearch.who.int/' },
    { recordId: 'mh-09', registryNumbers: [{ registry: '登记号', value: '样例对照-01' }], title: '常规全身麻醉围术期生命体征与体温连续无创监测质量前瞻性评价（对照样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需全麻围术期体温监测记录', status: '招募中', sortDate: '2024-10-12', source: '样例池', statusNote: '登记状态，未核实' },
    { recordId: 'mh-10', registryNumbers: [{ registry: '登记号', value: '样例对照-02' }], title: '危重症横纹肌溶解并发急性肾功能衰竭床旁血液净化疗效评价（对照样例）', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需肌酸激酶升高与肌红蛋白尿记录', status: '已完成', sortDate: '2023-09-01', source: '样例池', statusNote: '登记状态，未核实' }
  ],
  triggerDefs: [
    { key: 'sevoflurane', label: '七氟烷（Sevoflurane，挥发性吸入麻醉药）' },
    { key: 'isoflurane', label: '异氟烷（Isoflurane，挥发性吸入麻醉药）' },
    { key: 'desflurane', label: '地氟烷（Desflurane，挥发性吸入麻醉药）' },
    { key: 'enflurane', label: '安氟烷（Enflurane，挥发性吸入麻醉药）' },
    { key: 'succinylcholine', label: '琥珀胆碱（Succinylcholine，去极化肌松药）' },
    { key: 'vigorous_exercise', label: '剧烈运动（劳力性发作非药物因素）' },
    { key: 'heat_exposure', label: '高温环境（环境高热伴脱水应激）' },
    { key: 'idiopathic', label: '特发性/未知因素（未明确接触已知诱发物）' }
  ],
  triggerLog: {
    'demo-a': [
      { id: 'a-tg1', eventId: 'a-ev1', on: '2026-11-18', triggers: ['sevoflurane'], note: '术中麻醉维持使用 2% 七氟烷吸入诱发体温暴发（自述记录，未经医生确认归因）' }
    ],
        'demo-b': [
      { id: 'b-tg1', eventId: 'b-ev1', on: '2024-03-12', triggers: ['succinylcholine'], note: '术中诱导推注去极化肌松药琥珀胆碱后出现咬肌痉挛（自述记录）' },
      { id: 'b-tg2', eventId: 'b-ev2', on: '2025-07-20', triggers: ['heat_stress'], note: '盛夏剧烈运动后大量出汗伴肌肉轻微酸痛（自述记录）' },
      { id: 'b-tg3', eventId: 'b-ev3', on: '2025-10-15', triggers: ['strenuous_exercise'], note: '马拉松长跑后下肢肌肉僵硬伴尿色偏深（自述记录）' },
      { id: 'b-tg4', eventId: 'b-ev4', on: '2026-05-18', triggers: ['idiopathic'], note: '呼吸道感染发热后全身乏力酸胀（自述记录）' }
    ]
  },

  profiles: [
    {
      id: 'demo-a',
      name: '示例档案 A',
      tag: '术中吸入麻醉暴发高热急救期 · 监护中',
      isDemo: true,
      profile: {
        起病经过: '张华，男，30岁。2026-11 在胆囊切除术中吸入七氟烷维持麻醉后约40分钟，突发呼气末二氧化碳急骤升高至 88 mmHg，常规过度通气无法改善；随之出现全身骨骼肌强直、咬肌紧闭，体温短时间内暴发升至 41.2℃。麻醉医师立即识别恶性高热危象，即刻停用吸入麻醉药，纯氧过度通气，第一时间静脉注射首剂丹曲林钠 2.5 mg/kg，同时予以体表与胃管冰盐水降温、纠酸与降钾。抢救后肌强直逐渐松解，体温平稳回落，转入 ICU 密切监测横纹肌溶解与急性肾损伤转归（医生原话照录）。',
        确诊登记: '2026-11-18 术中体温峰值 41.2℃ 与 EtCO2 88 mmHg、肌酸激酶急骤升高已登记，待病情稳定后安排 RYR1 基因突变全外显子测序（判读归医生；本台不自动判定致残等级）',
        就诊医院: '国家呼吸与危重症医学中心/麻醉科重症监护室',
        医生行动计划原话: '持续监测动脉血气、肌酸激酶及尿肌红蛋白颜色；维持大剂量静脉补液与碳酸氢钠碱化尿液保护肾小管；备足注射用丹曲林钠以防复发（李主任）。'
      },
      bleeds: [
        { id: 'a-b1', start: '2026-11-06', end: '2026-11-07', note: '术中体温急骤飙升至 41.2℃ 伴广泛肌肉强直，急救处理后缓解（原文照录）', private: false }
      ],
      pmtEvents: [
        {
          id: 'a-pmt-1',
          date: '2026-11-18',
          title: '术中暴发性高热与骨骼肌强直抢救记录',
          modality: '麻醉危象监护记录',
          region: '全身骨骼肌与呼吸回路',
          finding: '停用七氟烷，纯氧过度通气。静注丹曲林钠 150 mg，大血管冰袋冷敷配合冰盐水灌肠。EtCO2 逐步自 88 mmHg 下降至 45 mmHg。',
          suv: 'EtCO2 88 mmHg / T 41.2℃',
          status: '急性高代谢危象已初步控制',
          surgical: '原手术暂停缝合关闭，带气管插管呼吸机支持转入 ICU',
          private: false
        },
        {
          id: 'a-pmt-2',
          date: '2026-11-19',
          title: 'ICU 横纹肌溶解与肾功能监测记录',
          modality: '重症床旁监护',
          region: '肾脏与骨骼肌系统',
          finding: '尿液呈深浓茶色，查尿肌红蛋白强阳性，肌酸激酶峰值达到 64200 U/L，经大量补液与碱化尿液，尿量维持 >150 mL/h。',
          suv: 'CK 峰值 64200 U/L',
          status: '横纹肌溶解高峰期',
          surgical: '维持保守水化碱化，暂未达床旁连续肾脏替代治疗（CRRT）指征',
          private: false
        }
      ],
      treatments: [
        { id: 'a-tr1', date: '2026-11-18 11:08', kind: '特异性解救', name: '注射用丹曲林钠（Dantrolene）', dose: '150 mg (2.5 mg/kg) 静注', route: '外周大静脉快速推注', sideEffect: '肌肉无力', private: false },
        { id: 'a-tr2', date: '2026-11-18 13:00', kind: '特异性解救', name: '注射用丹曲林钠（追加）', dose: '60 mg (1.0 mg/kg) 静滴', route: '静脉滴注', sideEffect: '无异常', private: false },
        { id: 'a-tr3', date: '2026-11-18 11:15', kind: '纠酸降钾', name: '5% 碳酸氢钠注射液', dose: '250 mL', route: '快速静滴', sideEffect: '无异常', private: false },
        { id: 'a-tr4', date: '2026-11-18 11:25', kind: '降钾治疗', name: '50%葡萄糖注射液+胰岛素', dose: '50 mL + 10 U 胰岛素', route: '静脉推注', sideEffect: '无异常', private: false },
        { id: 'a-tr5', date: '2026-11-18 11:10', kind: '物理降温', name: '冰盐水洗胃与大血管冰敷', dose: '体表冰敷+冰盐水胃管灌注', route: '物理降温', sideEffect: '寒战受抑', private: false },
        { id: 'a-tr6', date: '2026-11-19 08:00', kind: '水化碱化', name: '碳酸氢钠林格液持续水化', dose: '3000 mL/24h', route: '持续静滴', sideEffect: '无异常', private: false }
      ],
      labs: [
        { id: 'a-l01', date: '2026-11-18', metric: 'CK', value: 3200, unit: 'U/L', method: '速率法', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l02', date: '2026-11-18', metric: 'Mb', value: 450, unit: 'ng/mL', method: '化学发光法', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l03', date: '2026-11-18', metric: 'T_MAX', value: 41.2, unit: '℃', method: '食道连续温度探头', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l04', date: '2026-11-18', metric: 'EtCO2', value: 88, unit: 'mmHg', method: '红外旁流气体分析仪', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l05', date: '2026-11-18', metric: 'K_VAL', value: 6.8, unit: 'mmol/L', method: '床旁血气分析仪', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l06', date: '2026-11-18', metric: 'Lac', value: 8.4, unit: 'mmol/L', method: '床旁血气分析仪', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l07', date: '2026-11-18', metric: 'PH_VAL', value: 7.12, unit: 'pH', method: '床旁血气分析仪', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l08', date: '2026-08-10', metric: 'Cr', value: 88, unit: 'μmol/L', method: '肌酐氧化酶法', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l09', date: '2026-11-19', metric: 'CK', value: 64200, unit: 'U/L', method: '速率法', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l10', date: '2026-08-10', metric: 'Mb', value: 8200, unit: 'ng/mL', method: '化学发光法', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l11', date: '2026-11-19', metric: 'T_MAX', value: 37.4, unit: '℃', method: '食道连续温度探头', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l12', date: '2026-11-19', metric: 'EtCO2', value: 40, unit: 'mmHg', method: '红外旁流气体分析仪', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l13', date: '2026-11-19', metric: 'K_VAL', value: 4.3, unit: 'mmol/L', method: '床旁血气分析仪', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l14', date: '2026-11-19', metric: 'Lac', value: 1.8, unit: 'mmol/L', method: '床旁血气分析仪', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l15', date: '2026-11-19', metric: 'PH_VAL', value: 7.39, unit: 'pH', method: '床旁血气分析仪', org: '国家呼吸与危重症医学中心', private: false },
        { id: 'a-l16', date: '2026-09-15', metric: 'Cr', value: 165, unit: 'μmol/L', method: '肌酐氧化酶法', org: '国家呼吸与危重症医学中心', private: false }
      ],
      reports: [
        { id: 'a-rp1', date: '2026-11-18', title: '急诊术中麻醉危象抢救与丹曲林用药记录单', kind: '病历', source: '已取得原件照片', finding: '七氟烷诱发恶性高热危象，首剂静注丹曲林钠 2.5mg/kg，配合物理降温抢救成功', private: false },
        { id: 'a-rp2', date: '2026-11-18', title: '危象时急诊动脉血气与电解质多参数分析报告', kind: '化验', source: '已取得原件照片', finding: 'pH 7.12，高乳酸血症 8.4 mmol/L，高钾血症 6.8 mmol/L，重度混合型酸中毒', private: false },
        { id: 'a-rp3', date: '2026-11-19', title: '重症监护室床旁生化与横纹肌溶解复查单', kind: '化验', source: '已取得原件照片', finding: '肌酸激酶飙升至 64200 U/L，肌红蛋白 8200 ng/mL，肌酐升至 165 μmol/L', private: false },
        { id: 'a-rp4', date: '2026-11-20', title: '家属遗传咨询意向与家族既往麻醉意外自述（私密）', kind: '病历', source: '个人私密记录', finding: '自述患者表兄曾在阑尾炎全麻手术中发生不明原因高热猝死，私密保存待做家系验证', private: true }
      ],
      questions: [
        { id: 'a-q1', date: '2026-11-20', text: '现在肌酸激酶还在几万，大约需要几天尿液颜色才能彻底恢复正常？', category: '治疗', status: '待医生回复' },
        { id: 'a-q2', date: '2026-11-21', text: '出院以后如果家里孩子需要做包皮或扁桃体手术，麻醉前要怎么提醒医生？', category: '遗传预防', status: '待医生回复' }
      ]
    },
    {
      id: 'demo-b',
      name: '示例档案 B',
      tag: '恶性高热幸存者平稳期 · 家系遗传随访',
      isDemo: true,
      profile: {
        起病经过: '李敏，女，36岁。2024年行阑尾切除术，麻醉诱导使用琥珀胆碱后突发严重咬肌痉挛、呼吸阻力骤增及心动过速。主管麻醉医师高度怀疑恶性高热前驱，立即停用并换用静脉异丙酚与阿曲库铵完成简短手术，未发生重度高热，平稳苏醒。术后随访转诊罕见病遗传门诊，外周血全外显子测序明确携带 RYR1 基因杂合致病突变 c.102G>A (p.Arg34His)。家系筛查发现其弟弟同样携带该突变。现佩戴医疗警示手环，定期随访骨骼肌与心肌酶谱（医生原话照录）。',
        确诊登记: '2024-05-20 国家医学遗传学中心全外显子测序报告（RYR1 致病突变），确诊常染色体显性恶性高热易感性（判读归医生）',
        就诊医院: '北京协和医院 麻醉科罕见病门诊',
        医生行动计划原话: '终生禁用所有挥发性吸入麻醉药及琥珀胆碱；任何外科手术必须采用全静脉麻醉或椎管内麻醉；随身携带恶性高热易感医疗卡（潘主任）。'
      },
      bleeds: [
        { id: 'b-b1', start: '2024-03-12', end: '2024-03-14', note: '术中诱发咬肌痉挛早期阻断，平稳苏醒（原文照录）', private: false },
        { id: 'b-b2', start: '2024-05-18', end: '2024-05-20', note: '全外显子测序复核随访（原文照录）', private: false },
        { id: 'b-b3', start: '2025-05-10', end: '2025-05-12', note: '年度肌酶与生化随访（原文照录）', private: false },
        { id: 'b-b4', start: '2025-11-15', end: '2025-08-18', note: '家系健康宣教与随身卡登记（原文照录）', private: false },
        { id: 'b-b5', start: '2026-04-10', end: '2026-04-12', note: '私密随访排查记录（家系心理疏导）', private: true }
      ],
      pmtEvents: [
        {
          id: 'b-pmt-1',
          date: '2024-03-12',
          title: '术中诱导琥珀胆碱咬肌痉挛识别处置记录',
          modality: '麻醉手术记录',
          region: '颌下与呼吸道',
          finding: '推注琥珀胆碱后出现咬肌呈木僵状态，牙关紧闭无法开口插管。即刻停用，纯氧面罩加压通气，改用全静脉非去极化肌松药。',
          suv: '咬肌强直',
          status: '早期识别阻断危象',
          surgical: '顺利完成手术，未发生全身暴发',
          private: false
        },
        {
          id: 'b-pmt-2',
          date: '2024-05-20',
          title: '全外显子测序与 RYR1 基因突变报告',
          modality: '分子遗传学高通量测序',
          region: '外周血基因组 DNA',
          finding: '检出 RYR1 基因外显子2杂合突变 c.102G>A (p.Arg34His)，为 ACMG 评级致病性变异，确立恶性高热分子遗传易感性。',
          suv: 'RYR1 c.102G>A 杂合',
          status: '遗传学分子明确',
          surgical: '出具家系一级亲属筛查与麻醉安全预防方案',
          private: false
        },
        {
          id: 'b-pmt-3',
          date: '2025-06-15',
          title: '一级家系亲属 Sanger 测序遗传咨询随访',
          modality: '家系遗传验证',
          region: '外周血 DNA',
          finding: '同胞弟弟经 Sanger 测序确认为同一 RYR1 杂合致病变异携带者，纳入非触发麻醉防护档案。',
          suv: '家系阳性',
          status: '家系风险阻断',
          surgical: '发放恶性高热医疗警示手环',
          private: false
        }
      ],
      treatments: [
        { id: 'b-tr1', date: '2026-11-10 08:00', kind: '随访检查', name: '全静脉非触发麻醉预案备忘', dose: '备用丙泊酚/阿片类/顺苯磺酸阿曲库铵', route: '非触发麻醉方案', sideEffect: '耐受良好', private: false },
        { id: 'b-tr2', date: '2026-11-10 09:00', kind: '安全警示', name: '更新佩戴恶性高热医疗警示手环', dose: '随身携带', route: '个人警示', sideEffect: '无异常', private: false }
      ],
      labs: [
        { id: 'b-l01', date: '2024-03-12', metric: 'CK', value: 1450, unit: 'U/L', method: '速率法', org: '北京协和医院', private: false },
        { id: 'b-l02', date: '2024-03-12', metric: 'Mb', value: 180, unit: 'ng/mL', method: '化学发光法', org: '北京协和医院', private: false },
        { id: 'b-l03', date: '2024-03-12', metric: 'T_MAX', value: 38.8, unit: '℃', method: '腋温计', org: '北京协和医院', private: false },
        { id: 'b-l04', date: '2024-03-12', metric: 'EtCO2', value: 62, unit: 'mmHg', method: '红外气体分析', org: '北京协和医院', private: false },
        { id: 'b-l05', date: '2024-03-12', metric: 'K_VAL', value: 4.8, unit: 'mmol/L', method: '生化电极法', org: '北京协和医院', private: false },
        { id: 'b-l06', date: '2024-03-12', metric: 'Lac', value: 2.8, unit: 'mmol/L', method: '生化电极法', org: '北京协和医院', private: false },
        { id: 'b-l07', date: '2024-03-12', metric: 'PH_VAL', value: 7.32, unit: 'pH', method: '血气分析', org: '北京协和医院', private: false },
        { id: 'b-l08', date: '2024-03-12', metric: 'Cr', value: 74, unit: 'μmol/L', method: '肌酐氧化酶法', org: '北京协和医院', private: false },
        { id: 'b-l09', date: '2026-11-10', metric: 'CK', value: 145, unit: 'U/L', method: '速率法', org: '北京协和医院', private: false },
        { id: 'b-l10', date: '2026-11-10', metric: 'Mb', value: 38, unit: 'ng/mL', method: '化学发光法', org: '北京协和医院', private: false },
        { id: 'b-l11', date: '2026-11-10', metric: 'T_MAX', value: 36.5, unit: '℃', method: '电子体温计', org: '北京协和医院', private: false },
        { id: 'b-l12', date: '2026-11-10', metric: 'EtCO2', value: 37, unit: 'mmHg', method: '呼吸监测仪', org: '北京协和医院', private: false },
        { id: 'b-l13', date: '2026-11-10', metric: 'K_VAL', value: 4.3, unit: 'mmol/L', method: '生化电极法', org: '北京协和医院', private: false },
        { id: 'b-l14', date: '2026-11-10', metric: 'Lac', value: 1.2, unit: 'mmol/L', method: '生化电极法', org: '北京协和医院', private: false },
        { id: 'b-l15', date: '2026-11-10', metric: 'PH_VAL', value: 7.40, unit: 'pH', method: '血气分析', org: '北京协和医院', private: false },
        { id: 'b-l16', date: '2026-11-10', metric: 'Cr', value: 60, unit: 'μmol/L', method: '肌酐氧化酶法', org: '北京协和医院', private: false }
      ],
      reports: [
        { id: 'b-rp1', date: '2024-03-12', title: '急诊术中麻醉与琥珀胆碱反应记录单', kind: '病历', source: '已取得原件照片', finding: '咬肌强直牙关紧闭，及时识别停用触发药，改全静脉维持平稳苏醒', private: false },
        { id: 'b-rp2', date: '2024-05-20', title: '全外显子基因测序致病性变异分析报告', kind: '病理', source: '已取得原件照片', finding: 'RYR1 c.102G>A (p.Arg34His) 杂合错义致病变异，确立恶性高热分子易感', private: false },
        { id: 'b-rp3', date: '2026-11-10', title: '年度肌肉代谢与肾脏功能生化全套检验单', kind: '化验', source: '已取得原件照片', finding: '肌酸激酶 145 U/L，肌酐 60 μmol/L，电解质平衡，未见横纹肌损害表现', private: false },
        { id: 'b-rp4', date: '2026-04-12', title: '家系筛查心理随访记录单（私密）', kind: '随访', source: '原件已登记', finding: '私密随访记录', private: true }
      ],
      questions: [
        { id: 'b-q1', date: '2026-11-10', text: '如果弟弟打算备孕要孩子，子代遗传该突变的几率是多少？需要做产前诊断吗？', category: '遗传咨询', status: '已回复' }
      ]
    }
  ]
};
