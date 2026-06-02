# retitle：自动重命名空闲的 Claude Code / Codex / Cursor 会话

- 来源：ruanyf/weekly Issues
- 链接：https://github.com/ruanyf/weekly/issues/10129
- 分类：new-tool
- 日期：2026-05-30

## 一句话要点

retitle 是一个后台小工具，会话空闲约 5 分钟后根据最新对话内容自动重写标题，解决 Claude Code / Codex / Cursor 会话标题只用首条消息命名、后续无法检索的痛点。

## 核心结论

Claude Code、Codex、Cursor 都只用**第一条消息**给会话命名，之后标题再也不变——聊了两个小时侧边栏还显示最初那句话，几十个会话堆下来根本无法靠标题找回记录。retitle 通过后台守护进程监测空闲会话，自动用最新内容重新生成标题，一行命令即可安装为系统级后台服务。

## 新奇观点 / 启发

- **抓住了一个普遍但被忽视的体验缺陷**：三大 AI 编程工具都共享"首条消息命名、永不更新"的设计，这是日常高频但少有人专门解决的检索痛点。
- **离线启发式优先、AI 可选**：默认用本地启发式命名，零成本、无需 API key；需要更精炼标题时才一行配置切到 claude / codex 命令行或 Anthropic / OpenAI API，把"是否花钱用大模型"的选择权交给用户。
- **逆向适配三种异构存储格式**：Claude Code 追加 `ai-title` 行、Codex 改 SQLite、Cursor 改 `state.vscdb`——作者分别摸清每个工具的本地存储结构再按格式写回，是典型的"在官方未提供接口时绕过去"的工程做法。
- **强调安全边界与幂等性**：只在本地读写、只改标题字段、不碰对话内容，幂等执行，且尊重用户手动改过的标题（除非对话又有新进展），这些约束让自动化工具更值得信任。

## 为什么值得关注

对重度使用 AI 编程助手的开发者，会话标题的可检索性直接影响工作效率。retitle 用纯 Python、零第三方依赖、MIT 协议实现，安装成本极低（`retitle install` 一行装成 launchd / systemd 服务，每分钟自动运行），且默认离线无费用。它展示了一种"小而美"的工具思路：针对单一明确痛点，做到安全、幂等、可选增强，不过度设计。

## 原文要点摘录（精炼）

- 痛点：Claude Code / Codex / Cursor 均只用第一条消息命名会话，标题后续不更新，难以检索。
- 机制：会话空闲约 5 分钟后，根据最新内容重写标题，三工具均支持。
- 特点：
  - 纯 Python，零第三方依赖。
  - 默认离线启发式命名，无需 API key、无费用；可一行配置切到 claude / codex 命令行或 Anthropic / OpenAI API 生成更精炼标题。
  - 只在本地读写、只改标题字段、不碰对话内容；幂等；尊重手动改的标题（除非有新进展）。
  - 按各工具存储格式写回：Claude Code 追加 `ai-title` 行、Codex 改 SQLite、Cursor 改 `state.vscdb`。
  - `retitle install` 一行装成后台服务（macOS launchd / Linux systemd），每分钟运行。
- 仓库：https://github.com/study8677/retitle （MIT，含中英文 README）。
