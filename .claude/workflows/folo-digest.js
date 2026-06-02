export const meta = {
  name: 'folo-digest',
  description: '整理 Folo 未读内容:并发采集→快筛分类→并发精读→归档为每日 Markdown 日报,并标记已读',
  phases: [
    { title: '采集' },
    { title: '快筛' },
    { title: '精读' },
    { title: '汇总' },
    { title: '收尾' },
  ],
}

// ---- 参数 ----
const cfg = args || {}
const mode = cfg.mode || 'incremental' // baseline | incremental | daily
const today = cfg.today || 'unknown-date' // YYYY-MM-DD,由调用方传入(脚本内不能取系统时间)
const stamp = cfg.stamp || today // 批次时间戳,如 "16:06"
const root = cfg.root || 'folo-digest'
// folocli 本地安装的可执行文件(bin 名为 folo)。用本地路径而非 `npx --yes folocli@latest`:
// npx 每次都重新解析/下载(~3-5s),在 mark-read 循环里反复调用会让 agent 长时间无进展被判 stall 而失败。
const FOLO = cfg.folo || './node_modules/.bin/folo'

// 快筛分片大小:刻意调小,让每个 agent 工作量更小、并发更多(article 大头能切成 ~16 片)
const chunkSize = cfg.chunkSize || 50
// 精读上限:baseline 清积压时给得更大
const deepReadCap = cfg.deepReadCap || (mode === 'baseline' ? 120 : 70)

// 只处理「文章」和「社交」两个 view;图片/视频/音频/通知量少且价值低,直接忽略不采集。
// 资源向 articles 倾斜:更大的采集上限(它通常是绝对大头)。
const VIEWS = [
  { v: 0, name: 'articles', cap: cfg.articlesCap || (mode === 'baseline' ? 800 : 300) },
  { v: 1, name: 'social', cap: cfg.socialCap || (mode === 'baseline' ? 300 : 150) },
]
// 收尾标记已读时需要覆盖的全部 view(含被忽略的,避免残留零散未读)
const ALL_VIEW_IDS = [0, 1, 2, 3, 4, 5]

log(`folo-digest 启动: mode=${mode} date=${today} views=[${VIEWS.map((v) => `${v.name}:${v.cap}`).join(', ')}] chunkSize=${chunkSize} deepReadCap=${deepReadCap}`)

// =====================================================================
// daily 模式:读取当天产出,生成「今日总览」,不重新采集
// =====================================================================
if (mode === 'daily') {
  phase('汇总')
  const res = await agent(
    `你在生成 Folo「今日总览」日报汇总。今天是 ${today}。
任务:
1. 读取 ${root}/daily/${today}.md(若不存在则说明今天还没有增量整理,返回 note 即可)。
2. 读取 ${root}/archive/ 目录下文件名以 ${today} 开头的所有精读文件。
3. 在 ${root}/daily/${today}.md 顶部(标题行之后)用 Edit 插入或更新一个「## 🗓️ 今日总览(9点汇总)」小节,要求:
   - 按价值优先级排序,**最高优先级是: ① AI 新进展/新模型发布 ② 有想法的新工具/新产品**。
   - 提炼当天最值得关注的 5-10 条,每条一句话结论 + 原文链接 + 对应精读文件链接。
   - 末尾给一句当天趋势总结。
用中文。完成后必须调用结构化输出工具返回 {dailyFile, highlights(数组,字符串), note}。`,
    { label: 'daily-summary', phase: '汇总', schema: {
      type: 'object',
      properties: {
        dailyFile: { type: 'string' },
        highlights: { type: 'array', items: { type: 'string' } },
        note: { type: 'string' },
      },
      required: ['note'],
    } }
  )
  return { mode, today, ...res }
}

// =====================================================================
// 去重辅助:把标题 / URL 归一化为指纹,用于本批内归并 + 跨批次去重。
// =====================================================================
function normTitle(t) {
  return String(t || '')
    .toLowerCase()
    .replace(/^(rt|转发|分享)[\s::]*/i, '') // 去掉转发前缀
    .replace(/[^\p{L}\p{N}]+/gu, '') // 去掉所有非字母数字(空格、标点、emoji)
    .slice(0, 80)
}
function normUrl(u) {
  let s = String(u || '').trim().toLowerCase()
  if (!s) return ''
  s = s.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/[?#].*$/, '').replace(/\/+$/, '')
  return s
}
// 一个条目可能命中多个指纹(标题指纹 + URL 指纹),命中任一即视为重复。
function fingerprints(item) {
  const fp = []
  const nt = normTitle(item.title)
  const nu = normUrl(item.url)
  if (nt) fp.push('t:' + nt)
  if (nu) fp.push('u:' + nu)
  return fp
}

// =====================================================================
// 阶段 A:采集(按 view 并发)。每个 agent 分页拉取该 view 未读,写入 raw 文件。
// =====================================================================
phase('采集')
const COLLECT_SCHEMA = {
  type: 'object',
  properties: {
    view: { type: 'number' },
    name: { type: 'string' },
    count: { type: 'number' },
    file: { type: 'string' },
    note: { type: 'string' },
  },
  required: ['view', 'count', 'file'],
}

const collected = await parallel(VIEWS.map((view) => () =>
  agent(
    `你负责采集 Folo 中 view=${view.v}(${view.name})的全部未读条目元数据。

步骤:
1. 用 bash 调用:\`${FOLO} --format json timeline --unread-only --view ${view.v} --limit 100\`
2. 返回 JSON 路径为 data.entries[],每条取: entries.id, entries.title, entries.url, entries.description(截断到前 400 字作为 summary), entries.publishedAt, feeds.title(作为 feedTitle), 以及该订阅的分类(若无则空)。
3. 分页:若返回条数==100,用最后一条(最旧)的 publishedAt 作为 \`--cursor\` 继续拉取下一页,按 id 去重,直到某页返回 <100 条,或累计达到上限 ${view.cap} 条为止。
4. 把去重后的紧凑数组写入文件 \`${root}/state/raw-view-${view.v}.json\`,格式为 JSON 数组,每个元素 {id,title,url,summary,publishedAt,feedTitle}。
5. 若该 view 没有未读(count=0),也写入空数组 []。

注意:只取元数据,不要取全文。最后必须调用结构化输出工具返回 {view:${view.v}, name:"${view.name}", count:实际写入条数, file:"${root}/state/raw-view-${view.v}.json", note:简述}。`,
    { label: `collect:${view.name}`, phase: '采集', schema: COLLECT_SCHEMA }
  )
)).then((r) => r.filter(Boolean))

const totalCollected = collected.reduce((s, c) => s + (c.count || 0), 0)
log(`采集完成: 共 ${totalCollected} 条未读 (${collected.map((c) => `${c.name}:${c.count}`).join(', ')})`)

if (totalCollected === 0) {
  log('没有未读内容,结束。')
  return { mode, today, totalCollected: 0, selected: 0, deepRead: 0 }
}

// 读取跨批次去重记录:state/processed.json 形如 { "<指纹>": "<首次处理日期>" }。
// 用一个轻量 agent 读取(workflow 脚本本身无文件系统访问能力)。
// 容错:这一步非关键(失败顶多本批不做跨批次去重),agent 出错(如 socket 断连)时降级为空,不拖垮整个 workflow。
const processedFile = `${root}/state/processed.json`
let histRes = null
try {
  histRes = await agent(
    `读取 JSON 文件 ${processedFile}(若不存在或为空,视为 {})。它是一个对象,key 是历史已处理条目的指纹字符串。
请返回其中所有 key 组成的数组。最后必须调用结构化输出工具返回 {fingerprints: string[], count: number}。`,
    { label: 'load-processed', phase: '快筛', schema: {
      type: 'object',
      properties: { fingerprints: { type: 'array', items: { type: 'string' } }, count: { type: 'number' } },
      required: ['fingerprints'],
    } }
  )
} catch (e) {
  log(`⚠️ load-processed 失败(${String(e).slice(0, 80)}),本批跳过跨批次去重。`)
}
const historyFp = new Set(histRes?.fingerprints || [])
log(`跨批次去重: 已加载 ${historyFp.size} 条历史指纹`)

// =====================================================================
// 阶段 B:快筛分类(把每个 view 切成 chunk 并发筛选)
// 价值优先级: P1=AI进展/新模型 + 新工具/新产品 ; P2=重要资讯 + 深刻见解 ; 其余丢弃
// chunkSize 调小 → 更多 agent 并发,每个工作量小,质量更稳。
// =====================================================================
phase('快筛')
const chunks = []
for (const c of collected) {
  if (!c.count) continue
  for (let start = 0; start < c.count; start += chunkSize) {
    chunks.push({ view: c.view, name: c.name, file: c.file, start, end: Math.min(start + chunkSize, c.count) })
  }
}
log(`快筛: ${chunks.length} 个分片并发评估 (每片≤${chunkSize} 条)`)

const SCREEN_SCHEMA = {
  type: 'object',
  properties: {
    selected: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          url: { type: 'string' },
          summary: { type: 'string' },
          feedTitle: { type: 'string' },
          bucket: { type: 'string', enum: ['ai-progress', 'new-tool', 'news', 'insight'] },
          score: { type: 'number' },
          reason: { type: 'string' },
        },
        required: ['id', 'title', 'bucket', 'score'],
      },
    },
    scanned: { type: 'number' },
  },
  required: ['selected', 'scanned'],
}

const screened = await parallel(chunks.map((ck) => () =>
  agent(
    `你是 Folo 内容价值筛选器。读取文件 ${ck.file},取数组中索引 [${ck.start}, ${ck.end}) 的条目进行评估。

用户的价值取向(权重从高到低):
- **P1-最高**:① AI 领域的新进展 / 新模型发布(bucket="ai-progress");② 有想法、有价值的新工具 / 新产品(bucket="new-tool")。
- **P2-次级**:③ 重要的资讯和新闻(bucket="news");④ 深刻且有启发性的见解(bucket="insight")。
- 其余(日常闲聊、转发、广告、纯图片无信息、重复、营销软文)一律丢弃,不要入选。

评分 score 1-5(5=必读)。**严格筛选**,宁缺毋滥:
- P1 类别只要相关且有实质信息就可入选(score≥3)。
- P2 类别要确有重要性/启发性才入选(score≥4)。
- 拿不准或价值低的 → 丢弃。

仅返回入选条目(含 id,title,url,summary,feedTitle,bucket,score,reason 一句中文理由),以及 scanned=本分片实际评估条数。最后必须调用结构化输出工具返回结果。`,
    { label: `screen:${ck.name}[${ck.start}-${ck.end}]`, phase: '快筛', schema: SCREEN_SCHEMA }
  ).catch((e) => { log(`⚠️ 快筛分片失败跳过: ${ck.name}[${ck.start}-${ck.end}](${String(e).slice(0, 50)})`); return null })
)).then((r) => r.filter(Boolean))

// 合并 + 去重 + 排序(P1 优先、高分优先)
// 去重三层:① 同 id ;② 同标题/同 URL 归并(多源转载只留 1 条,保留先到的高分项);
//          ③ 跨批次:命中 processed.json 历史指纹的直接跳过。
const bucketRank = { 'ai-progress': 0, 'new-tool': 1, 'news': 2, 'insight': 3 }
const seenId = new Set()
const seenFp = new Set() // 本批已占用的标题/URL 指纹
let allSelected = []
let dupBatch = 0 // 本批内重复(标题/URL 撞车)
let dupHistory = 0 // 跨批次重复(历史已处理)

// 先按"优先级高 + 分高"排序候选,保证归并时留下的是更优的那条
const candidates = []
for (const s of screened) for (const item of (s.selected || [])) candidates.push(item)
candidates.sort((a, b) => {
  const r = (bucketRank[a.bucket] ?? 9) - (bucketRank[b.bucket] ?? 9)
  if (r !== 0) return r
  return (b.score || 0) - (a.score || 0)
})

for (const item of candidates) {
  if (!item.id || seenId.has(item.id)) continue
  const fps = fingerprints(item)
  // ③ 跨批次:历史里出现过 → 跳过
  if (fps.some((f) => historyFp.has(f))) { dupHistory++; continue }
  // ② 本批内标题/URL 撞车 → 跳过(已排序,留下的是更优先的)
  if (fps.some((f) => seenFp.has(f))) { dupBatch++; continue }
  seenId.add(item.id)
  fps.forEach((f) => seenFp.add(f))
  allSelected.push(item)
}
// allSelected 已是排好序的(candidates 有序、按序 push)
const totalScanned = screened.reduce((s, x) => s + (x.scanned || 0), 0)
log(`快筛完成: 评估 ${totalScanned} 条,入选 ${allSelected.length} 条(去重剔除: 本批撞车 ${dupBatch} · 历史重复 ${dupHistory})`)

// 精读上限:超出部分按优先级截断并记录
let toDeepRead = allSelected
let deferred = 0
if (allSelected.length > deepReadCap) {
  deferred = allSelected.length - deepReadCap
  toDeepRead = allSelected.slice(0, deepReadCap)
  log(`⚠️ 入选 ${allSelected.length} 条超过精读上限 ${deepReadCap},本次精读前 ${deepReadCap} 条(按 P1>P2、高分优先),其余 ${deferred} 条仅进摘要列表。`)
}

// =====================================================================
// 阶段 C:并发精读(每条一个 agent,取全文 / WebFetch,写 archive 文件)
// =====================================================================
phase('精读')
const DEEP_SCHEMA = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    title: { type: 'string' },
    url: { type: 'string' },
    bucket: { type: 'string' },
    score: { type: 'number' },
    archiveFile: { type: 'string' },
    takeaway: { type: 'string' },
    conclusion: { type: 'string' },
    novelPoints: { type: 'array', items: { type: 'string' } },
    whyMatters: { type: 'string' },
    readStatus: { type: 'string', enum: ['full', 'summary-only', 'web', 'failed'] },
  },
  required: ['id', 'title', 'archiveFile', 'takeaway', 'readStatus'],
}

function slug(title, id) {
  const s = (title || 'untitled')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
  return `${today}-${s || 'untitled'}-${String(id).slice(-6)}`
}

const deepRead = await parallel(toDeepRead.map((item) => () => {
  const archiveFile = `${root}/archive/${slug(item.title, item.id)}.md`
  // 单篇精读失败(stall / socket 断连 / 漏调结构化输出)降级为 null 并被 filter 掉,
  // 绝不向上抛错——否则一篇读不动就会让整个 parallel(进而整个 workflow)报 failed。
  return agent(
    `你要精读一篇 Folo 条目并写成归档笔记。

条目: id=${item.id}
标题: ${item.title}
链接: ${item.url || '(无)'}
来源: ${item.feedTitle || ''}
分类: ${item.bucket} (score ${item.score})
摘要: ${item.summary || ''}

步骤:
1. 取全文:运行 \`${FOLO} --format json entry read ${item.id}\`(返回 data.content 为 readability HTML,提取其中正文文字)。
2. 若全文为空/过短,或这是论文/外部长文/需要看原网页:用 WebFetch 抓取链接 ${item.url || ''} 的正文;必要时用 WebSearch 补充背景(尤其论文要点、模型发布的关键指标)。
3. 深入分析,提炼:核心结论(conclusion)、新奇/有启发的观点(novelPoints,数组)、为什么值得关注(whyMatters)、一句话要点(takeaway)。
4. 用 Write 写归档文件 ${archiveFile},Markdown 格式,中文,包含:
   # 标题
   - 元信息(来源 / 链接 / 分类 / 日期 ${today})
   ## 一句话要点
   ## 核心结论
   ## 新奇观点 / 启发
   ## 为什么值得关注
   ## 原文要点摘录(精炼,非全文照搬)
5. readStatus: full=取到全文 / web=靠网页抓取 / summary-only=只能用摘要 / failed=都失败。

**重要约束(避免卡死/漏输出)**:
- 任何单个抓取动作(folocli / WebFetch / WebSearch)若约 60 秒内拿不到结果就果断放弃该来源,改用已有摘要并标 summary-only,**不要反复重试或长时间挂起**。
- 即使取不到正文也要写出一份基于摘要的笔记并如实标 summary-only/failed,**绝不编造**。
- 无论成功与否,**最后一步必须调用结构化输出工具**返回结果(含 archiveFile=${archiveFile})。`,
    { label: `read:${String(item.title).slice(0, 24)}`, phase: '精读', schema: DEEP_SCHEMA }
  ).catch((e) => { log(`⚠️ 精读失败跳过: ${String(item.title).slice(0, 24)}(${String(e).slice(0, 50)})`); return null })
})).then((r) => r.filter(Boolean))

log(`精读完成: ${deepRead.length} 篇 (${deepRead.filter((d) => d.readStatus === 'full' || d.readStatus === 'web').length} 篇取到正文)`)

// 未精读的入选条目(超额部分),保留为摘要级
const summaryOnly = allSelected.slice(toDeepRead.length).map((i) => ({
  id: i.id, title: i.title, url: i.url, bucket: i.bucket, score: i.score, takeaway: i.summary || '',
}))

// =====================================================================
// 阶段 D:汇总写入当天日报
// 关键修复:不再把巨型 JSON 丢给 agent 让它自由发挥(旧版因此 6 万字读完忘了输出而崩)。
// 改为在脚本内把 Markdown 完整排好版,agent 只负责「机械落盘」,任务极简、几乎不会失败。
// =====================================================================
phase('汇总')
const dailyFile = `${root}/daily/${today}.md`
const HEAD = {
  'ai-progress': '### 🤖 AI 进展 / 新模型',
  'new-tool': '### 🛠️ 新工具 / 新产品',
  'news': '### 📰 重要资讯',
  'insight': '### 💡 深刻见解',
}
const ORDER = ['ai-progress', 'new-tool', 'news', 'insight']
function clip(s, n) {
  s = (s || '').replace(/\s+/g, ' ').trim()
  return s.length > n ? s.slice(0, n) + '…' : s
}
function relArchive(af) {
  let p = af || ''
  if (p.startsWith(root + '/')) p = p.slice(root.length + 1)
  return '../' + p // 形如 ../archive/xxx.md
}

const md = []
md.push(`## 🕘 整理批次 ${stamp} (mode=${mode})`, '')
for (const b of ORDER) {
  const items = deepRead.filter((d) => d.bucket === b).sort((a, c) => (c.score || 0) - (a.score || 0))
  if (!items.length) continue
  md.push(HEAD[b], '')
  for (const it of items) {
    const link = it.url ? ` ([原文](${it.url}))` : ''
    const concl = it.conclusion ? ` **结论**: ${clip(it.conclusion, 120)}` : ''
    md.push(`- **${it.title}**${link} — ${clip(it.takeaway, 140)}${concl} [精读](${relArchive(it.archiveFile)})`)
  }
  md.push('')
}
if (summaryOnly.length) {
  md.push('### 📎 其余入选(仅摘要)', '')
  for (const it of summaryOnly) {
    const link = it.url ? ` ([原文](${it.url}))` : ''
    md.push(`- **${it.title}**${link} — ${clip(it.takeaway, 100)}`)
  }
  md.push('')
}
md.push(`> 本批: 采集 ${totalCollected} · 评估 ${totalScanned} · 入选 ${allSelected.length} · 精读 ${deepRead.length}${deferred ? ` · 超额未精读 ${deferred}` : ''}`, '')
const batchMd = md.join('\n')

const synth = await agent(
  `你只需要做一件机械的事:把下面预先排好版的 Markdown 内容落盘到日报文件 ${dailyFile}。

规则:
1. 先用 Read 尝试读取 ${dailyFile}。
2. 若文件不存在:用 Write 创建,内容为 \`# Folo 日报 · ${today}\\n\\n\` 之后紧跟下面的「批次内容」。
3. 若文件已存在:用 Read 取得现有全文,然后用 Write 写回「原有全文 + 一个空行 + 下面的批次内容」(即在末尾追加,保留之前所有批次)。
4. 下面的内容**已经排好版,原样写入,一个字都不要改写、不要重排、不要增删、不要做总结**。

===批次内容(原样写入)===
${batchMd}
===批次内容结束===

完成后必须调用结构化输出工具返回 {dailyFile:"${dailyFile}", bytes:文件总字节数}。`,
  { label: 'synthesize', phase: '汇总', schema: {
    type: 'object',
    properties: { dailyFile: { type: 'string' }, bytes: { type: 'number' } },
    required: ['dailyFile'],
  } }
)

// =====================================================================
// 阶段 E:标记已读
// baseline:按 view 批量清积压(含被忽略的图片/视频/音频/通知,避免残留)。
// incremental:只标记本批采集到的具体条目,避免误清新到达的未读。
// =====================================================================
phase('收尾')
// 收尾各步用 try/catch 包裹:此时日报已落盘,标记已读/写回去重记录即使个别 agent 偶发失败
// (socket 断连、stall),也不应让整个 workflow 报 failed。失败仅记日志,主体产出已完成。
if (mode === 'baseline') {
  try {
    await parallel(ALL_VIEW_IDS.map((vid) => () =>
      agent(
        `运行 \`${FOLO} entry mark-all-read --view ${vid}\` 把 view=${vid} 下的未读全部标记已读。最后必须调用结构化输出工具返回 {ok:布尔, note:简述}。`,
        { label: `markread:view${vid}`, phase: '收尾', schema: { type: 'object', properties: { ok: { type: 'boolean' }, note: { type: 'string' } }, required: ['ok'] } }
      )
    ))
    log('baseline 已按 view 批量标记已读,积压已清。')
  } catch (e) {
    log(`⚠️ baseline 标记已读部分失败(${String(e).slice(0, 80)})。`)
  }
} else {
  try {
    await agent(
      `把本批已整理的条目逐个标记已读。

这些 raw 文件里(JSON 数组,每个元素有 id 字段)是本批采集到的全部条目:
${collected.map((c) => c.file).join('\n')}

请用一条 bash 命令完成(本地 folo 很快,不要用 npx,不要一条条单独发命令以免超时):
1. 用 python3 从上面的 raw 文件中读出所有 id。
2. 对每个 id 运行 \`${FOLO} entry mark-read <id>\`,失败的跳过并计数。
建议直接用类似下面的一行 python 驱动(请按实际文件列表填充):
\`\`\`
python3 -c "import json,subprocess; files=[...]; ids=[e['id'] for f in files for e in json.load(open(f))]; ok=0; bad=0;\\nimport sys\\nfor i in ids:\\n    r=subprocess.run(['${FOLO}','entry','mark-read',str(i)]);\\n    ok+=(r.returncode==0); bad+=(r.returncode!=0)\\nprint('marked',ok,'failed',bad)"
\`\`\`
跑完后,最后必须调用结构化输出工具返回 {marked:成功数, failed:失败数}。`,
      { label: 'mark-read-batch', phase: '收尾', schema: { type: 'object', properties: { marked: { type: 'number' }, failed: { type: 'number' } }, required: ['marked'] } }
    )
  } catch (e) {
    log(`⚠️ mark-read-batch 失败(${String(e).slice(0, 80)}),本批可能有条目未标记已读(下次会重新采集到)。`)
  }
}

// 跨批次去重记录:把本批所有入选条目(精读 + 摘要)的指纹写回 processed.json,
// 下次运行即可跳过同标题/同 URL 的转载。脚本内算好指纹,agent 只做合并落盘。
const batchFps = []
for (const it of allSelected) for (const f of fingerprints(it)) batchFps.push(f)
const uniqBatchFps = Array.from(new Set(batchFps))
if (uniqBatchFps.length) {
  try {
    await agent(
      `更新跨批次去重记录文件 ${processedFile}。
步骤:
1. Read ${processedFile}(不存在或为空则视为 {})。
2. 把下面这批指纹合并进去,每个新指纹的值设为日期 "${today}"(已存在的 key 保留原值,不要覆盖)。
3. 用 Write 写回合并后的 JSON 对象(紧凑或缩进均可)。

本批指纹(JSON 数组):
${JSON.stringify(uniqBatchFps)}

最后必须调用结构化输出工具返回 {totalKeys: 写回后的 key 总数, added: 新增数}。`,
      { label: 'save-processed', phase: '收尾', schema: {
        type: 'object',
        properties: { totalKeys: { type: 'number' }, added: { type: 'number' } },
        required: ['totalKeys'],
      } }
    )
    log(`跨批次去重: 已记录本批 ${uniqBatchFps.length} 条指纹到 processed.json`)
  } catch (e) {
    log(`⚠️ save-processed 失败(${String(e).slice(0, 80)}),本批 ${uniqBatchFps.length} 条指纹未写回(下次可能重复精读)。`)
  }
}

return {
  mode, today,
  totalCollected, totalScanned,
  selected: allSelected.length,
  deepRead: deepRead.length,
  deferred,
  dailyFile: synth?.dailyFile || dailyFile,
}
