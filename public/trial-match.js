/* 35 号 · 试验匹配纯函数（MH 原型态 · 展示层计算）
 * 红线（E7）：
 *   ① 判据只来自样例池真实存在的字段（title/studyType）；未结构化 → '?' 不进已对照分母
 *   ② 药物靶点不进分母（本样例池没有靶点字段，函数签名也不收靶点）
 *   ③ 可对照项不足 2 条不给百分数
 *   ④ 待确认（'?'）按 0 符合计，不进已对照分母
 *   ⑤ 百分数只在展示层算；四档分层（高/中/低/暂不分层），不写判读列
 *   ⑥ 明确说明：这不是入组资格，也不代表效果；登记状态未核实，以官方登记页为准 · 快照 2026-11-22
 */
;(function (global) {
  'use strict'

  var RELEVANT = /malignant\s+hyperthermia|dantrolene|ryr1|cacna1s|恶性高热|丹曲林/i

  function items(facts, prefs) {
    var out = []
    var title = String(facts && facts.title || '')
    var type = String(facts && facts.studyType || '')
    var pref = prefs && prefs.type ? String(prefs.type) : 'all'

    /* ① 疾病相关性（硬性） */
    out.push({
      state: RELEVANT.test(title) ? '✓' : '✕',
      label: '与本台疾病相关（恶性高热／MH／丹曲林抢救／RYR1基因检测）',
      hard: true,
      got: '题目「' + (title.length > 40 ? title.slice(0, 40) + '…' : title) + '」（样例池字段 title）',
      req: '登记题目或研究对象与恶性高热相关'
    })

    /* ② 研究类型 vs 用户偏好 */
    if (pref !== 'all') {
      var want = pref === 'interventional' ? '介入性' : '观察性'
      out.push({
        state: type.indexOf(want) >= 0 ? '✓' : (type ? '✕' : '?'),
        label: '研究类型符合你的偏好',
        hard: false,
        got: type ? '样例池类型「' + type + '」（字段 studyType）' : '样例池未存类型（需人工核对）',
        req: '研究类型为「' + want + '」（你在建档里选的偏好，只影响排序与对照，不是入排条件）'
      })
    }

    /* ③ 招募状态 */
    out.push({
      state: '?',
      label: '仍在招募（可入组）',
      hard: false,
      got: '样例池只有演示状态文字，条目无法结构化，标为待确认，需核方案原文（登记状态一律「未核实」· 快照官方登记页为准 · 快照 2026-11-22）',
      req: '当前在招募期且名额可用——需核官方登记页为准'
    })
    return out
  }

  function score(items) {
    var comparable = (items || []).filter(function (i) { return i.state !== '?' })
    if (comparable.length < 2) return { pct: null, ok: 0, m: comparable.length, tier: '暂不分层', reason: '可对照项不足 2 条，条目无法结构化，标为待确认，需核方案原文' }
    var ok = comparable.filter(function (i) { return i.state === '✓' }).length
    var pct = Math.round(ok / comparable.length * 100)
    return {
      pct: pct,
      ok: ok,
      m: comparable.length,
      tier: tierOf(pct),
      reason: '这不是入组资格，也不代表效果；登记状态未核实，以官方登记页为准 · 快照 2026-11-22'
    }
  }

  function tierOf(pct) {
    if (pct == null) return '暂不分层'
    if (pct >= 75) return '高'
    if (pct >= 40) return '中'
    if (pct >= 1) return '低'
    return '暂不分层'
  }

  function tierLabel(pct) {
    if (pct == null) return '暂不分层（可对照不足）'
    if (pct >= 75) return '高 · 字段都对得上'
    if (pct >= 40) return '中 · 部分对得上'
    if (pct >= 1) return '低 · 少数对得上'
    return '暂不分层'
  }

  var Matcher = { items: items, score: score, tier: tierOf, tierLabel: tierLabel, RELEVANT: RELEVANT }
  global.MHTrialMatch = Matcher
})(typeof window !== 'undefined' ? window : globalThis)
