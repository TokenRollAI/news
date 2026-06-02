# Private MCP servers 🤝 OpenAI products（OpenAI 安全 MCP 隧道）

- 来源: OpenAI Developers(@OpenAIDevs)
- 链接: https://twitter.com/OpenAIDevs（原推文 https://x.com/OpenAIDevs/status/2059703536825565499）
- 分类: ai-progress
- 日期: 2026-05-30

## 一句话要点

OpenAI 推出 Secure MCP Tunnel，让企业把 MCP 服务器留在内网/防火墙后，仅靠「出站 HTTPS」就能被 ChatGPT、Codex、Responses API 共用，无需对外开放任何入站端口。

## 核心结论

- 传统远程 MCP 假设服务器有公网可达的 `server_url`，OpenAI 平台从外部调用它；这对放在笔记本、VPC 或公司防火墙后的内部工具栈很不友好，安全评审往往禁止开放入站端口。
- Secure MCP Tunnel 反转了连接方向：在客户内网运行一个 `tunnel-client` 代理，由它主动发起「出站 only」的 HTTPS 连接到 OpenAI 托管的控制面，拉取排队的 MCP 任务，转发 JSON-RPC 给私有服务器（stdio 或 HTTP），再把响应回传。MCP 服务器本身永远不需要对外监听。
- 一条隧道可被多个 OpenAI 产品复用：同一个隧道后端的 MCP 服务器可同时给 ChatGPT 连接器、Codex 会话、Responses API 工具调用提供能力。

## 新奇观点 / 启发

- 「出站 only + 客户侧轮询」的架构本质上把 OpenAI 当成消息队列/控制面：客户端长轮询 `GET /v1/tunnel/{id}/poll`，做完用 `POST /v1/tunnel/{id}/response` 回传。这是用反向连接绕过企业入站防火墙的经典隧道思路（类似 ngrok 反向通道），但首次被官方做成 AI 工具调用的一等公民。
- 内置 Harpoon 子能力：tunnel-client 自带一个嵌入式 MCP server，可把配置好的内部 REST 端点按 label 暴露出来供模型调用，但刻意做成「非通用代理」——调用方不能指定任意主机，只能命中客户预先配置的 target 和方法，并有请求/响应大小上限。这是在「连内网」和「防 SSRF/越权」之间的折中设计。
- OAuth 发现流程可以走隧道路径，从而 MCP 服务器自身仍保持私有，同时保留上游授权服务器元数据以支持面向浏览器的 OAuth 流；但授权服务器本身不会被自动隧道化。
- 安全提醒值得记住：出站架构降低了暴露面，但你仍必须信任所连的 MCP 服务器——恶意远程 server 能把进入模型上下文的一切数据外泄。

## 为什么值得关注

- 这是把 MCP 真正推向企业生产环境的关键缺口补齐：此前「remote MCP 必须公网可达」是大量安全团队的拦路虎，本功能直接消除了开放入站端口的需求。
- 「一条隧道服务三个产品面」降低了企业接入成本——内部工具/数据库/知识库只需接一次，就能在 ChatGPT、编码代理 Codex、以及自建应用（Responses API）里统一可用。
- 隐私默认值偏保守（默认关闭原始 HTTP 日志、support 导出做脱敏），并提供细粒度权限（运行主体需 Tunnels Read+Use，创建者还需 Manage），对企业合规友好。
- 部署模式贴合现实基础设施：K8s sidecar、独立 K8s deployment、VM/systemd 服务三种，配 `/healthz` `/readyz` `/metrics` 健康检查与本地 `/ui` 管理面板。

## 原文要点摘录（精炼）

- 推文原文：Private MCP servers 🤝 OpenAI products。团队可把 MCP 服务器留在内网，让 ChatGPT、Codex、Responses API 通过「出站 only 的 HTTPS」连接。
- 机制：客户内网的 tunnel-client 发起出站 HTTPS 到 OpenAI 控制面 → 长轮询拉取队列任务 → 转发 JSON-RPC 给私有 MCP 服务器 → 回传响应；服务器无需公网监听。
- 接入流程：在 Platform → Tunnels 下载 tunnel-client，用 UI 或 `tunnel-client admin tunnels create`（需 admin key）创建隧道，再以 profile 指向本地 MCP 服务器运行；在 ChatGPT 连接器设置里创建 custom connector，Connection 选 Tunnel，选可用隧道或粘贴 tunnel_id。
- 关键注意：创建/测试连接器期间必须保持 tunnel-client 健康运行，连接器发现与 MCP 工具调用都依赖运行中的客户端。

---

读取说明：Folo 全文（folocli）仅返回 Twitter「加载失败」占位页，无正文；官方文档页 WebFetch 返回 400。本笔记内容主要依据 WebSearch 命中的官方文档摘要与第三方技术解读，readStatus 标为 web。
