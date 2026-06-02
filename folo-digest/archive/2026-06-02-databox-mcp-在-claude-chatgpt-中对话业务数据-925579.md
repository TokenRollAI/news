# Databox MCP - 在 Claude/ChatGPT 中对话业务数据

- 来源: Product Hunt 热门
- 链接: https://www.producthunt.com/r/QOQ2YENIDC56TM (跳转至 https://databox.com/mcp)
- 分类: new-tool
- 日期: 2026-06-02

## 一句话要点

Databox 推出官方 MCP 服务,让 Claude、ChatGPT、Cursor、n8n 等 AI 工具直接连接你的业务指标,用自然语言进行分析、写入数据并触发自动化工作流。

## 核心结论

Databox(一家做业务数据看板/BI 的公司)把它聚合的指标与历史数据通过一个托管的 MCP 端点(`https://mcp.databox.com/mcp`)暴露给 AI 客户端。用户只需在 Claude、ChatGPT、Cursor 或 n8n 中添加这个 MCP 连接器(OAuth 2.0 或 Bearer Token 鉴权),即可:

- ANALYZE:用 AI 充当"按需数据分析师",基于真实指标、口径定义和历史上下文回答营收趋势、用户行为、营销表现等问题,给出可解释的结论而非裸数字。
- INGEST:把新数据从 AI 工具直接推入 Databox,可清洗杂乱 CSV、从 API 拉取数据、添加自定义内部指标,无需搭建数据管道或做清理工作。
- AUTOMATE:因为 AI 持续连接系统,洞察可转化为周期性摘要、定时报告、智能告警和自动工作流。

## 新奇观点 / 启发

- 把 MCP 定位为 BI 工具的"出口层":不是再造一个 AI 看板,而是让现有 AI 助手成为业务数据的统一入口,数据留在 Databox 内,访问权由用户掌控(强调"data stays protected & access is under your control")。
- 双向能力(读 + 写)是亮点:多数数据类 MCP 只读,Databox MCP 还支持 INGEST,让 AI 既能查询又能把整理后的数据写回,把"对话"延伸到数据治理。
- 用 n8n 提供两种接入方式(MCP Client Tool 节点用于 AI Agent,直接 HTTP/JSON-RPC 用于数据同步),显示 MCP 正在从"聊天助手插件"演进为可编排的自动化基础设施。
- 强调"AI 做数学用你的口径定义",直指 LLM 直接算业务数据易出错/口径不一致的痛点——把指标计算交给 Databox 的引擎而非模型本身。

## 为什么值得关注

- 这是一个成熟 BI/数据厂商把 MCP 作为正式产品形态(而非实验)推出的代表案例,反映 MCP 已成为 B 端 SaaS 接入 AI 的标准通道。
- 对关注 AI + 数据分析、AI Agent 自动化、或正在为自家产品做 MCP server 的团队,提供了一个"读写 + 自动化"三段式能力设计的参考范式。
- 跨客户端(Claude Web/Desktop、ChatGPT 开发者模式、Cursor、n8n、任意 MCP Client)的覆盖,说明 MCP 生态互通性正在快速落地。

## 原文要点摘录(精炼)

- 三步使用:① Connect securely(经 MCP 安全接入,数据受保护、访问可控)② Talk to your AI(提问,Databox 用你的指标与历史做计算)③ Turn insights into action(在 AI 工具内直接触发告警、报告、工作流)。
- MCP 端点统一为 `https://mcp.databox.com/mcp`,Claude 桌面端配置示例(`claude_desktop_config.json`)使用 `"type": "http"` + Bearer Token;Claude/ChatGPT 走 OAuth 2.0 自定义连接器流程。
- Cursor 配置通过 `npx -y mcp-remote https://mcp.databox.com/mcp --allow-http`。
- ANALYZE 示例:询问营收趋势、用户行为、营销活动表现,得到带解释的洞察。
- INGEST 示例:上传杂乱 CSV 让 AI 清洗标准化、从 API 拉数据存入 Databox、无设置添加自定义内部指标。
- AUTOMATE 示例:定时 AI 分析与报告、关键指标变化时智能告警、自动生成带上下文的高管摘要。
