# Quoting Karen Kwok for Reuters Breakingviews

- 来源: Simon Willison's Weblog
- 链接: https://simonwillison.net/2026/May/31/anthropic-run-rate/#atom-everything
- 分类: news
- 日期: 2026-05-31

## 一句话要点

Anthropic 把"最近 28 天的消费型客户销售额 ×13、月订阅额 ×12"两段相加得出所谓的"run-rate revenue",用极短窗口年化推算出动辄数百亿美元的营收口径,本质是一种被放大的趋势外推。

## 核心结论

Simon Willison 引用 Reuters Breakingviews 专栏作者 Karen Kwok 援引"知情人士"披露的 Anthropic "run-rate revenue"(营收年化口径)定义:

1. **消费型(consumption-based)客户**:取最近 28 天的销售额,乘以 13(28 天 ×13 ≈ 364 天,即年化为一整年)。
2. **订阅型(subscription)客户**:取当月订阅收入,乘以 12。
3. 两部分相加,即为对外公布的"run-rate revenue"。

这个口径的关键在于:它不是已实现的真实年度营收,而是把一个极短时间窗口(28 天/单月)的最新销售额线性外推为全年数字。在营收高速增长(过去三年号称每年增长超 10 倍)的背景下,这种"取最近一段乘以倍数"的算法会系统性地放大头条数字。

## 新奇观点 / 启发

- **"28 天 ×13"这个细节本身极具揭示性**:用 28 天而非整月,再乘 13 而不是直接乘 12,是为了让年化窗口贴着最近、增长最快的那一段数据,从而抓住增长曲线的最高斜率。
- **run-rate 与累计真实销售额可能严重背离**:Kwok 在原 3 月专栏中指出,Anthropic 法庭文件披露的"自 2023 年商业化以来全时段累计销售额超过 50 亿美元",而同期对外宣称的 run-rate 已达 190 亿美元——一个是历史累计真金白银,一个是把最近窗口年化的推算值,二者不是一回事却常被混为一谈。
- **"AI revenue hallucination"(AI 营收幻觉)**:Kwok 借用 LLM "幻觉"概念反讽——AI 公司报出的营收数字本身就带有"幻觉"成分,看起来权威实则是外推。
- **增长越快,口径误导性越强**:在指数增长阶段,年化短窗口会让 run-rate 远超过去 12 个月的实际营收,投资者若把它当成"已赚到的年营收"会严重高估公司当下规模。

## 为什么值得关注

- AI 公司的天价估值很大程度建立在 run-rate 这类口径上。理解"run-rate ≠ 实际年营收"对判断 Anthropic、OpenAI 等公司的真实财务体量至关重要。
- 这条引文记录了 Anthropic run-rate 的精确计算方式,是少见的口径"拆解证据",可作为后续追踪其营收里程碑(14B→19B→30B→47B)时的换算参照。
- 提醒读者:看到 AI 厂商宣布的"run-rate revenue $XX billion"时,应追问背后的窗口长度与年化倍数,而非直接当作年营收。

## 原文要点摘录(精炼)

> Anthropic 把"run-rate revenue"分两部分定义:取消费型计费客户最近 28 天的销售额并乘以 13;再把月订阅额乘以 12;两者相加。
> ——Karen Kwok,Reuters Breakingviews,援引"知情人士"

背景补充(来自 Kwok 2026-03-10 专栏《Anthropic gives lesson in AI revenue hallucination》):法庭文件显示 Anthropic 自 2023 年商业化以来累计销售额"超过 50 亿美元"(CFO Krishna Rao 口径),而对外宣称的 run-rate 为 190 亿美元;两者的巨大落差揭示了把短期趋势外推为年化数字的脆弱性。截至 2026 年 5 月,Anthropic 公布的 run-rate 已攀升至约 470 亿美元。
