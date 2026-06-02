# OpenAI Agents SDK：面向长任务智能体的生产级 Harness

- 来源：BestBlogs.dev - Artificial Intelligence（Score >= 90）
- 链接：https://www.bestblogs.dev/en/video/4334a09
- 分类：ai-progress（score 4）
- 日期：2026-06-01

## 一句话要点

OpenAI 把新版 Agents SDK 重新定位为「模型原生 harness」，通过内置沙箱执行、可恢复状态与 harness/算力分离，把长任务智能体从原型推向可生产部署的工程范式。

## 核心结论

- **harness 成为智能体的核心竞争层**：在智能体里，「harness」指模型之外的所有组件——指令、工具、审批、追踪、handoff、断点续跑等编排逻辑。OpenAI 认为光有最强模型不够，要让模型发挥全部能力，必须让执行方式贴合模型「天然最擅长的运行模式」（即所谓 in-distribution、贴近 Codex 式智能体的行为），这在长任务、多工具协同场景下尤其能提升可靠性与性能。
- **原生沙箱执行**：SDK 现在原生支持在受控计算环境中运行智能体，让其安全地读写文件、安装依赖、运行代码、调用工具。开发者可自带沙箱，或使用内置支持的 Blaxel、Cloudflare、Daytona、E2B、Modal、Runloop、Vercel。
- **可持久化执行（durable execution）是长任务关键**：通过 harness 与算力分离，把智能体状态外置；配合快照（snapshot）与重建（rehydration），即使沙箱容器失效或过期，也能在新容器中从上个检查点恢复——对长 horizon 任务来说，这是「灾难性失败」与「轻微卡顿」的区别。
- **当前限制**：harness 与沙箱能力先在 Python 上线，TypeScript 待后续；code mode 与子智能体（subagents）也在向两端补齐。能力经 API 通用可用，按 token 与工具用量标准计费。

## 新奇观点 / 启发

- **「模型原生 harness」这一定位本身是观点**：OpenAI 把竞争对手归为三类并指出各自缺陷——模型无关框架灵活但用不满前沿模型能力；模型厂商 SDK 贴近模型却对 harness 缺乏可见性；托管智能体 API 部署简单但限制了运行位置。它想兼得「贴近模型 + 可见可控 + 可自由部署」。
- **Manifest 抽象描述工作区**：可挂载本地文件、定义输出目录、从 S3 / GCS / Azure Blob / Cloudflare R2 拉数据，给模型一个「输入在哪、输出写哪、如何在长任务中组织工作」的可预测工作区——这是把「文件系统语义」工程化为智能体一等公民。
- **默认对抗式安全模型**：设计假设存在 prompt injection 与数据外泄企图；harness 与算力分离的另一价值是把凭证隔离在模型生成代码的执行环境之外。
- **行业观察的对照视角**：多位评论者指出，OpenAI 这次端出的沙箱执行、可配置内存、文件系统工具、持久化状态、harness/算力分离，几乎都是 Anthropic 的 Claude Code 从设计之初就内置的核心前提，而非可选插件——侧面说明「智能体基础设施层」已从差异化卖点变为入场门槛（table stakes）。

## 为什么值得关注

智能体竞争正从「比模型」转向「比 harness / 基础设施层」。这次更新标志着 OpenAI 直接下场与那些做独立「智能体控制平面」的厂商竞争。对要把智能体投产的团队，可持久化执行、沙箱隔离、可移植工作区是从 demo 走向生产的硬门槛；这套抽象（Manifest、快照恢复、provider 可插拔）也提供了一个可参照的工程模板。同时 SDK 并未锁定 OpenAI 模型——经 Chat Completions API 可接 100+ 其他 LLM，降低厂商绑定风险。

## 原文要点摘录（精炼）

- harness = 模型之外的编排组件总和；目标是让执行「in-distribution」，贴近前沿模型表现最佳的模式。
- 新版 SDK 给模型提供包含指令、工具、审批、追踪、handoff、resume bookkeeping 的 harness，外加可配置内存、沙箱感知编排、类 Codex 文件系统工具与标准化集成。
- 沙箱：自带或用 Blaxel / Cloudflare / Daytona / E2B / Modal / Runloop / Vercel。
- Manifest：挂载本地文件、定义输出目录、接 AWS S3 / GCS / Azure Blob / Cloudflare R2。
- 持久化：状态外置 + 快照/重建，容器失效可在新容器从检查点续跑；可对接 Temporal、Dapr、Restate、DBOS 等持久执行方案。
- 安全：假设对抗条件，分离 harness 与 compute 以隔离凭证。
- 可用性：Python 先行，TS 随后；code mode 与 subagents 在路上；按 API token 与工具用量计费。
