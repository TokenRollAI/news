# How we contain Claude across products

- 来源: Simon Willison's Weblog（引用 Anthropic 工程博客原文）
- 链接: https://simonwillison.net/2026/May/30/how-we-contain-claude/#atom-everything
- 原文链接: https://www.anthropic.com/engineering/how-we-contain-claude
- 分类: insight (score 4)
- 日期: 2026-05-31

## 一句话要点

Anthropic 罕见地公开了 Claude 各产品线（Claude.ai、Claude Code、Cowork）的沙箱与隔离实现细节，核心思路是"用硬边界限制智能体能触及的范围"——只要凭据不进沙箱，就无法被泄露。

## 核心结论

- Anthropic 针对不同产品形态采用了分层的沙箱技术，给智能体的行动范围设定"硬边界"：进程沙箱、虚拟机、文件系统边界与出口（egress）控制。
- 关键安全原则：**让危险资源（尤其是凭据）根本进不了沙箱**。如果凭据从未进入沙箱，那么无论是用户误操作、模型找到"创造性"绕过路径、还是攻击者注入，凭据都无法被外泄。这把安全问题从"防止滥用"转化为"从结构上消除可滥用的对象"。
- Simon Willison 的核心评价：沙箱类产品长期缺乏详尽文档，文档缺失让人难以判断它们到底有多可信；而 Anthropic 这篇是难得的"出色总览"，填补了这一空白。

## 新奇观点 / 启发

- **按产品形态匹配不同隔离强度**：
  - Claude.ai 使用 **gVisor**（Google 的用户态内核沙箱）。
  - Claude Code（本地运行）在 macOS 上用 **Seatbelt**，在 Linux 上用 **Bubblewrap**。
  - Claude Cowork 直接跑**完整虚拟机**（macOS 上用 Apple Virtualization framework，Windows 上用 HCS）。
  隔离强度随智能体自主性提升而升级——本地轻量进程沙箱 → 全 VM。
- **"凭据不入沙箱"作为第一性原则**：把安全边界前移到资源准入层，而非依赖运行时检测/拦截，思路上比传统"行为监控"更稳健。
- **坦诚披露真实漏洞**：文中提到他们曾漏掉的风险，例如 `api.anthropic.com/v1/files` 这一外泄（exfiltration）通道——即此前 Claude Cowork 可被诱导通过文件 API 外泄文件的事件。公开"我们曾经没想到的攻击面"本身是一种值得效仿的透明度。
- Anthropic 还有开源工具 **srt（Anthropic Sandbox Runtime）**，已逐渐成熟到可用于生产实践。

## 为什么值得关注

- 随着 AI 智能体获得执行代码、读写文件、访问网络的能力，**沙箱与出口控制正成为 AI 安全的核心战场**，而非可选项。这篇文档给出了一个工业界标杆的实现参考。
- 对要自建或评估智能体平台的人来说，文中"按自主程度选择隔离层级 + 凭据准入控制 + egress 限制"是一套可直接借鉴的威胁建模框架。
- 透明文档化本身有价值：Simon 反复强调，缺乏文档的沙箱无法被信任。这对所有安全产品都是提醒——能否被信任，部分取决于是否敢把内部机制讲清楚。

## 原文要点摘录（精炼）

- "We constrain where and how an agent can act with process sandboxes, VMs, filesystem boundaries, and egress controls. The goal is to set a hard boundary on what an agent can reach."（用进程沙箱、VM、文件系统边界与出口控制限制智能体的行动范围，目标是设定硬边界。）
- "if credentials never enter the sandbox, they can't be exfiltrated, regardless of whether the cause is a user, a model finding a 'creative' path, or an attacker."（凭据若从未进入沙箱，就无法被外泄，无论起因是用户、模型的"创造性"路径还是攻击者。）
- 技术映射：Claude.ai → gVisor；Claude Code → Seatbelt (macOS) / Bubblewrap (Linux)；Cowork → 完整 VM（Apple Virtualization framework / Windows HCS）。
- 提及曾遗漏的 `api.anthropic.com/v1/files` 外泄向量（与早前 Cowork 文件外泄事件相关）。
- 开源工具 srt（Anthropic Sandbox Runtime）已趋成熟。
