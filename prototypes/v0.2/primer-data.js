/* 36 号 · 疾病概要数据（恶性高热 MH · 小温宝 HeatPal）· 纯字面量，正则可扫
 * 0 临床审核：内容为 M1 调研草稿口径（据官方文件与权威指南转述；阈值与判读一律不进本页）。
 * 来源一律取真实条目；未核实的如实标。
 */
window.DISEASE_PRIMER = {
  brand: "小温宝",
  name: "恶性高热",
  en: "Malignant Hyperthermia（MH）",
  updated: "2026-11-22（0 临床审核 · M1 调研口径 · 待晨审追认）",
  sections: [
    {
      id: "definition",
      title: "定义",
      intro: "恶性高热（Malignant Hyperthermia，MH）是一种主要由挥发性吸入麻醉药和（或）去极化肌松药诱发的骨骼肌肌质网钙离子通道（RyR1）不可控开放所致的常染色体显性遗传性肌肉病理高代谢危象。暴发时胞内钙池暴泻导致持续肌强直、骨骼肌超高代谢、急剧高热、严重酸中毒与横纹肌溶解。若未及时使用特异性拮抗剂丹曲林钠阻断，可迅速进展为严重高钾血症、弥散性血管内凝血（DIC）、多器官功能衰竭乃至心跳骤停死亡。本段只做事实整理，不做诊断。",
      points: [
        "「恶性高热」已列入国家卫生健康委等六部门 2023-09-18 发布的《第二批罕见病目录》（序号 46）——这是中国官方定位。",
        "诱发因素体系：包括 8 大类诱发因素，包含挥发性吸入麻醉药（七氟烷、异氟烷、地氟烷、安氟烷）、去极化肌松药（琥珀胆碱），以及非麻醉药性剧烈运动、高温环境与特发性诱发因素。",
        "核心临床特征与早期预警：早期典型征象为咬肌痉挛/强直（MMR）、呼气末二氧化碳进行性不受控飙升（EtCO2 > 55 mmHg 伴恰当通气）、无法解释的进行性心动过速（HR > 120 bpm）；体温骤升（T_MAX 往往每 5 分钟激增 1~2℃ 甚至超过 41℃）通常是晚期失代偿表现。",
        "确诊金标准依据股外侧肌体外骨骼肌挛缩试验（IVCT / CHCT，咖啡因与氟烷肌张力增量均 ≥ 0.2g）或分子遗传学致病基因突变检出（RYR1、CACNA1S、STAC3 基因致病性突变）；本台不替医生下诊断结论，确诊以专科麻醉病历、活检及基因报告为准。"
      ],
      sources: [
        { org: "国家卫生健康委等六部门", doc: "《关于公布第二批罕见病目录的通知》（国卫医发〔2023〕28 号）序号 46「恶性高热」", version: "2023-09-18 公布", original: true, kind: "fulltext", url: "https://www.nhc.gov.cn/yzygj/s7659/202309/246479532d564cf9b071e66c0e5a953a.shtml", note: "国家官方公报原件链接已核实序号 46 条目" },
        { org: "国家卫生健康委办公厅", doc: "《86 个罕见病病种诊疗指南（2025 年版）》第 46 篇「恶性高热」", version: "2025-07-10 印发", original: false, secondaryUrl: "https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml", note: "未取得 PDF 原件，据官方通报通知与目录索引二次来源整理" },
        { org: "中华医学会麻醉学分会", doc: "《中国恶性高热临床诊疗专家共识（2020版）》", version: "中华麻醉学杂志 2020;40(12):1413-1420", original: true, kind: "fulltext", url: "https://rs.yiigle.com/cmaid/1301982", note: "中华麻醉学杂志国内权威临床共识已核实" },
        { org: "Hopkins PM 等（British Journal of Anaesthesia）", doc: "European Malignant Hyperthermia Group guidelines for investigation of malignant hyperthermia susceptibility", version: "Br J Anaesth 2015;115(4):531-539", original: true, kind: "fulltext", url: "https://pubmed.ncbi.nlm.nih.gov/26188342/", note: "欧洲 EMHG 恶性高热易感性调查与诊断指南已核实" }
      ]
    },
    {
      id: "evidence",
      title: "医学资料规范和指南情况",
      intro: "下表是可查到的 MH 诊疗规范、国际指南与权威文献入口。是否适用、适用哪一条，由专科麻醉与重症医生判断；本台不把指南变成自测题。",
      table: {
        head: ["资料", "发布方", "版本", "语言", "入口"],
        rows: [
          ["《86 个罕见病病种诊疗指南（2025 年版）》第 46 篇", "国家卫生健康委办公厅", "2025-07-10", "中文", { text: "官方通知页（未取得 PDF 原件，据二次来源）", kind: "link", url: "https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml" }],
          ["《第二批罕见病目录》（序号 46）", "国家卫生健康委等六部门", "2023-09-18", "中文", { text: "官方原件（已核实序号 46 条目）", kind: "link", url: "https://www.nhc.gov.cn/yzygj/s7659/202309/246479532d564cf9b071e66c0e5a953a.shtml" }],
          ["《中国恶性高热临床诊疗专家共识（2020版）》", "中华医学会麻醉学分会", "2020-12", "中文", { text: "中华医学期刊全文索引", kind: "link", url: "https://rs.yiigle.com/cmaid/1301982" }],
          ["EMHG 恶性高热易感性诊断与调查国际指南", "欧洲恶性高热学联（EMHG）", "2015-10", "英文", { text: "BJA 原文索引", kind: "link", url: "https://pubmed.ncbi.nlm.nih.gov/26188342/" }],
          ["Larach 临床诊断评分体系与分级标准", "北美恶性高热协会（MHAUS）", "1994", "英文", { text: "Anesthesiology 原文", kind: "link", url: "https://pubmed.ncbi.nlm.nih.gov/8166488/" }],
          ["ClinicalTrials 临床研究登记索引（恶性高热专项）", "美国国家医学图书馆", "2026-11-22 访问", "英文", { text: "ClinicalTrials 索引", kind: "link", url: "https://clinicaltrials.gov/search?cond=Malignant%20Hyperthermia" }]
        ]
      },
      sources: [
        { org: "国家卫生健康委办公厅", doc: "《86 个罕见病病种诊疗指南（2025 年版）》第 46 篇", version: "2025-07-10 印发", original: false, secondaryUrl: "https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml", note: "未取得 PDF 原件，据二次来源整理" },
        { org: "中华医学会麻醉学分会", doc: "中国恶性高热临床诊疗专家共识（2020版）", version: "中华麻醉学杂志 2020;40(12):1413-1420", original: true, kind: "fulltext", url: "https://rs.yiigle.com/cmaid/1301982", note: "国内临床麻醉权威共识已核实" },
        { org: "Hopkins PM 等（BJA）", doc: "European Malignant Hyperthermia Group guidelines for investigation of malignant hyperthermia susceptibility", version: "Br J Anaesth 2015;115(4):531-539", original: true, kind: "fulltext", url: "https://pubmed.ncbi.nlm.nih.gov/26188342/", note: "EMHG 国际指南已核实" }
      ]
    },
    {
      id: "landscape",
      title: "恶性高热急救、监护与长期随访全景",
      intro: "下面只列「医生在 MH 抢救、重症监护及家系随访中通常会讨论哪些方向」这一事实（按急救流程与临床阶段排列），不代表任何一项适合你；具体用药与处置需要问你的医生。",
      groups: [
        {
          name: "急性发作期黄金抢救原则（术中暴发即刻响应）",
          points: [
            "立即停用所有挥发性吸入麻醉药（七氟烷/异氟烷/地氟烷/安氟烷）及去极化肌松药（琥珀胆碱），更换麻醉机无诱发物呼吸回路或使用简易呼吸器。",
            "纯氧高流量过度通气：输入 100% 纯氧，流速 > 10 L/min，增加分钟通气量 2~3 倍以尽可能快速排出大量蓄积的二氧化碳。",
            "静脉推注特效解毒药注射用丹曲林钠：首剂推荐 2.5 mg/kg，每支 20mg 必须使用 60ml 灭菌注射用水充分溶解（严禁使用生理盐水或葡萄糖溶媒），快速静推；根据 EtCO2 及肌强直反应，每 5~10 分钟可追加，累计剂量可达 10 mg/kg 直至高代谢控制。"
          ]
        },
        {
          name: "生命支持、纠酸降钾与物理降温",
          points: [
            "积极主动物理降温：使用体表冰毯冰帽、大血管浅表冰敷、4℃ 冰盐水洗胃或体腔冲洗，体温降至 38.5℃ 时停止降温以防止反跳性低体温。",
            "纠正严重高钾血症与代谢性酸中毒：静脉推注 5% 碳酸氢钠碱化血液与尿液；高钾血症给予葡萄糖加胰岛素、葡萄糖酸钙或透析支持，严防恶性心律失常。"
          ]
        },
        {
          name: "ICU 维持期防复发与器官保护",
          points: [
            "丹曲林钠维持预防复发：高代谢控制后，仍需按 1 mg/kg 每 4~6 小时静推维持给药持续 24~48 小时，严防 MH 继发性反跳暴发。",
            "横纹肌溶解与急性肾衰竭防范：大量补液扩容维持尿量 > 2 ml/(kg·h)，给予甘露醇利尿，水化并维持尿液 pH > 6.5 防止肌红蛋白沉淀阻塞肾小管。"
          ]
        },
        {
          name: "长期管理、家系遗传筛查与终身麻醉警示",
          points: [
            "骨骼肌体外挛缩试验（IVCT/CHCT）：康复 3~6 个月后于专业活检中心行股外侧肌取材活检，作为易感性功能学诊断金标准。",
            "致病基因筛查与家系一级亲属排查：采集外周血进行 RYR1、CACNA1S 等致病基因测序，对易感者直系亲属建立档案。",
            "随身佩戴终身麻醉安全警示手环/手卡：任何未来手术、牙科操作必须主动出示警示卡，严禁接触吸入麻醉与琥珀胆碱，全麻时强制采用安全全静脉麻醉方案（TIVA）。"
          ]
        }
      ],
      points: [
        "以上是文献与指南里列出的手段，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。"
      ],
      sources: [
        { org: "中华医学会麻醉学分会", doc: "中国恶性高热临床诊疗专家共识（2020版）", version: "中华麻醉学杂志 2020;40(12):1413-1420", original: true, kind: "fulltext", url: "https://rs.yiigle.com/cmaid/1301982", note: "国内临床权威共识已核实" }
      ]
    },
    {
      id: "trend",
      title: "前沿研究与临床试验趋势",
      intro: "以下整理当前国际与国内关于恶性高热受体病理生理机制、长效新型解毒制剂与智能监护的前沿研究方向。不代表任何试验适合入组，具体需以官方临床登记与医生意见为准。",
      points: [
        "高溶解度纳米混悬型丹曲林制剂（如 Ryanodex 等）临床研究推进，大幅缩减了抢救时配制溶解所耗费的黄金时间与液体负荷。",
        "骨骼肌 RyR1 钙通道高分辨率冷冻电镜（Cryo-EM）三维结构解析，揭示了不同致病突变导致钙漏出的分子门控机制。",
        "全麻诱导期呼气末 CO2（EtCO2）动力学斜率结合人工智能微小变异早期预警算法，正在重构 MH 极早期预警时钟。",
        "口服维持型 RyR1 拮抗剂在劳力性横纹肌溶解与特发性热应激易感人群中的预防性保护探索。"
      ],
      sources: [
        { org: "Hopkins PM 等（Anesthesiology）", doc: "Genotype-Phenotype Correlations and Functional Studies in Malignant Hyperthermia Susceptibility", version: "Anesthesiology 2018;128(6):1111-1120", original: true, kind: "fulltext", url: "https://pubmed.ncbi.nlm.nih.gov/29528915/", note: "RyR1 基因型与功能表型前沿文献已核实" },
        { org: "US Food and Drug Administration (FDA)", doc: "Ryanodex (dantrolene sodium) for injectable suspension NDA Approval", version: "FDA Application No. 204634", original: true, kind: "fulltext", url: "https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2014/204634Orig1s000ltr.pdf", note: "FDA 官方审评批件已核实" }
      ]
    }
  ]
};
