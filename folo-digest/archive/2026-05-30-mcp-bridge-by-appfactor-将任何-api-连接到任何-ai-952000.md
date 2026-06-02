# MCP Bridge by Appfactor - 将任何 API 连接到任何 AI 代理

- 来源:Product Hunt 热门
- 链接:https://www.producthunt.com/r/WGVXQYBLFVKRIK
- 分类:new-tool(score 3)
- 日期:2026-05-30

## 一句话要点

MCP Bridge 自动把任意 REST / GraphQL / SOAP / gRPC API 转译成带语义注解的 MCP 工具,无需写胶水代码,可自托管,并通过 "Code Mode" 把上下文消耗削减约 98%。

## 核心结论

MCP Bridge 的定位不是 API 网关,而是 "面向 AI Agent 的工具层":它读取一份 schema(OpenAPI 3、GraphQL introspection、WSDL、.proto),自动为每个操作生成完整类型化、带行为注解和文档的 MCP 工具,让 Claude、GPT、Gemini 等任意 MCP 客户端可以直接调用。

它解决的核心矛盾是:历史遗留 API 与大多数现有 API 从未为 "调用方是 LLM" 这一场景设计——schema 缺乏语义上下文、工具边界模糊、payload 大量吞噬上下文窗口。MCP Bridge 在单一控制平面上完成工具的暴露、治理与优化,避免了为每个服务分别创建和维护几百个 MCP server。

产品用 Rust 构建,以 Docker 容器自托管(AWS ECS / Azure Container Apps 等),运行时零外部 SaaS 依赖,数据不出企业网络。已上架 AWS 与 Azure Marketplace。

## 新奇观点 / 启发

- **"Not a gateway" 的明确切割**:API 网关只做 HTTP 路由,而 MCP Bridge 做网关从未被设计去做的事——工具策展(curation)、响应后处理以减少 token 浪费、上下文窗口管理,以及面向 AI 的可观测性(延迟、吞吐、token 用量、错误率)。这是一种把 "API → LLM" 当作独立中间件品类来定义的思路。
- **Code Mode 的反直觉设计**:不是把上百个工具定义都塞给模型,而是只暴露 3 个 meta-tool,让 LLM 按需发现工具、并通过在安全的 Boa(JavaScript)沙箱里编排调用(30 秒超时)。效果是 ~48,000 tokens 降到 ~960 tokens(约 98% 削减),能力不变。
- **行为注解自动推断**:read-only / destructive / idempotent / open-world 等提示能从 API 语义自动推断(示例中 28 个 read-only、31 个 idempotent、4 个 destructive),且可逐工具编辑,直接服务于 Agent 的安全决策。
- **语义工具搜索**:用全文检索 + trigram 模糊匹配 + 可选的 pgvector/HNSW 向量相似度做混合检索,把 "工具发现" 从静态目录升级为语义搜索。
- **声明式响应后处理**:unwrap / select / exclude / limit / sort / flatten / aggregate 等规则(或自定义沙箱 JS)逐工具裁剪响应,直接对准 "原始 payload 太贵" 的痛点。

## 为什么值得关注

随着 MCP 成为连接 LLM 与外部能力的事实标准,企业面临的现实问题是 "手里几十上百个老 API 如何低成本接入 Agent"。MCP Bridge 抓住的正是这个落地缝隙:不重写服务、不手写工具定义、声称 2 分钟而非 2 周即可上线一个 MCP server。

更值得关注的是它对 "上下文经济学" 的工程化思考——把 token 成本、工具发现、响应裁剪当作一等公民,这代表了 MCP 工具生态从 "能用" 走向 "在生产中可治理、可观测、省成本" 的演进方向。对平台工程、AI 工程师和需要把 API 资产规模化接入 Agent 的企业团队都有参考价值。

## 原文要点摘录(精炼)

- 支持协议:REST、GraphQL、SOAP、gRPC;schema 来源支持 URL / 粘贴 / 文件上传(OpenAPI JSON/YAML、GraphQL introspection、WSDL、gRPC server reflection 或 .proto)。
- 四步工作流:导入 schema → 自动生成 MCP 工具(带类型化输入输出、参数映射、行为注解、文档)→ 运行时执行(校验输入、映射参数、处理鉴权、转发请求、后处理响应)→ 用 Code Mode 扩展。
- 企业鉴权:Bearer、Basic、API Key、OAuth2、AWS Cognito SRP;Web UI 支持 OIDC(Entra ID、Keycloak、Auth0、Okta)。
- 可靠性:每 API 令牌桶限流、带 jitter 的指数退避、可配置重试策略、健康检查。
- 可观测性:延迟、吞吐、按工具/按 API 指标、token 用量拆解、错误率;Enterprise 版支持 OpenTelemetry。
- 商业:自托管 · 免费试用 · 无需信用卡;上架 AWS 和 Azure Marketplace,分层从评估版到企业级部署。
- 示例数据:某次生成 42 个工具,平均每工具 487 tokens;Code Mode 下整体 ~960 tokens(对比原始 ~48,000)。
