# Second Brain for AI - 适用于 Claude/ChatGPT/Cursor 的持久内存

- 来源: Product Hunt 热门
- 链接: https://www.producthunt.com/r/DHJEGKLQBKHAGY
- 分类: new-tool
- 日期: 2026-06-01

## 一句话要点

一个开源、自托管的「共享记忆层」，把你在 Claude / ChatGPT / Cursor 等多个 AI 工具之间散落的上下文统一存进你自己的 Cloudflare 账户，靠语义检索随时召回，而非每个 app 各自为政的私有记忆。

## 核心结论

- 解决的痛点：每个 AI app 都有自己的内置记忆，但上下文（项目、决策、偏好）无法跨工具迁移，用户得反复重新解释自己。
- 方案：一份「共享大脑」接入所有 AI 工具，存一次、处处可用。关键差异点是**数据归属权**——记忆存在用户自己的 Cloudflare 账户里，没有平台能控制或收回。
- 技术形态：基于 Cloudflare 全家桶（Workers + D1 SQLite + Vectorize 向量库 + Workers AI），通过 MCP（Model Context Protocol）协议对接各类 AI 客户端，一键 Deploy 即可自托管。MIT 许可，个人规模下全部跑在免费额度。

## 新奇观点 / 启发

- **「记忆即你的资产，而非平台的资产」**：刻意强调记忆 self-hosted 在用户自己账户里，把厂商锁定（vendor lock-in）问题正面拎出来作为卖点，这是与各家内置记忆最本质的区别。
- **语义召回而非关键词匹配**：保存时无需精确措辞，提问「我对定价模型做了什么决定」也能找回当初用别的话写下的笔记——靠 Vectorize 向量检索 + chunking + 去重。
- **「记忆只有被填满才有用」的入口哲学**：工具把捕获入口铺到上下文自然产生的每个场景——CLI（`brain remember`/`brain recall`）、Obsidian 社区插件自动同步、iOS 快捷指令（Brain Dump / Save to Brain）、Chrome 扩展一键抓取页面或选中文字、任意 AI 对话中途调用 `remember`。降低录入摩擦是记忆产品成败的关键。
- **MCP 作为「记忆中间件」的范式**：用一套标准协议把记忆能力插到任何兼容客户端，预示 MCP 正在成为 AI 工具间共享状态/能力的通用接口。
- 工具集设计精简且语义清晰：`remember`（存）/ `append`（追加不产生重复）/ `update`（整体替换）/ `recall`（按语义找）/ `list_recent`（按日期浏览）/ `forget`（删）。

## 为什么值得关注

- 多 AI 工具并用已成常态（Claude 写文档、ChatGPT 做杂务、Cursor 写代码），「上下文割裂」是真实且普遍的痛点，这类跨工具记忆层有明确需求。
- 完全开源 + 自托管 + 免费额度运行，对注重隐私和数据主权的开发者门槛极低，可直接 fork 部署。
- 是观察 MCP 生态如何落地「持久记忆」这一基础能力的好样本；其 `/capture`、`/mcp` 等 API 端点设计也可供同类工具借鉴。

## 原文要点摘录（精炼）

- 定位：One shared memory, available in every AI tool you use；记忆 "lives in your own account. No platform controls it, and no platform can take it away."
- 部署：Click Deploy 自动 provision；需设置 `AUTH_TOKEN`（可用易记短语，或 `openssl rand -base64 32` 生成安全令牌）作为各客户端连接密码。
- 验证示例：`curl -X POST https://<worker-url>/capture -H "Authorization: Bearer <token>" -d '{"content":"...","source":"test"}'` → `{"ok":true,"id":"..."}`。
- 集成：CLI（`npm install -g second-brain-cf-cli`）、Obsidian 插件、iOS 快捷指令、浏览器扩展、Bookmarklet。
- API 端点：/capture、/append、/update、/list、/count、/tags、/stats、/chat、/mcp。
- 技术栈：Cloudflare Workers · D1 SQLite · Vectorize · Workers AI · MCP TypeScript SDK · MIT License，个人规模全免费额度，数据留在用户自己的 Cloudflare 账户。
