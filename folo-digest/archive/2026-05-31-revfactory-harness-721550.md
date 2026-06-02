# revfactory/harness — 为 Claude Code 打造 AI agent 团队架构的"元工厂"

- 来源: GitHub All Languages Weekly Trending
- 链接: https://github.com/revfactory/harness
- 分类: new-tool
- 日期: 2026-05-31

## 一句话要点

Harness 是一个 Claude Code 插件/元技能(meta-skill):你用一句话描述领域需求,它就自动把需求拆解成一支专门化的 multi-agent 团队,并生成这些 agent 所需的 skills——从 6 种预设团队架构模式中挑选最合适的方案。

## 核心结论

- Harness 定位在 Claude Code 生态的 **L3 元工厂(Meta-Factory)层**,具体子层是 **Team-Architecture Factory(团队架构工厂)**:它"生产其他 harness",而不是它本身是一个 harness。
- 核心交互极其简单:对 Claude Code 说一句"Build a harness for this project"(或韩文"하네스 구성해줘"、日文"ハーネスを構成して"),插件就会基于领域描述自动生成 `.claude/agents/`(agent 定义文件)和 `.claude/skills/`(技能文件)。
- 工作流分 6 个阶段:领域分析 → 团队架构设计 → 生成 agent 定义 → 生成 skill → 集成编排 → 验证测试。
- 提供 6 种团队架构模式:Pipeline(顺序依赖)、Fan-out/Fan-in(并行独立)、Expert Pool(按上下文选择性调用)、Producer-Reviewer(生成后质检)、Supervisor(中心 agent 动态派活)、Hierarchical Delegation(自上而下递归委派)。
- 作者声称效果显著:在 15 个软件工程任务上做的自测 A/B 实验里,平均质量分从 49.5 提升到 79.3(+60%),15/15 全胜,输出方差降低 32%;且任务越难收益越大(基础 +23.8 / 进阶 +29.6 / 专家 +36.2)。但作者明确标注这是"n=15,作者自测,第三方复现待定"。

## 新奇观点 / 启发

- **"元工厂"的分层心智模型很有意思**:作者把整个 Claude Code agent 生态系统化地分成 L2/L3 等层级,并坦诚地把自己和邻居(Archon、meta-harness、ECC、wshobson/agents、LangGraph)用"X 是…,Harness 是…"的并列句式逐一对比,主动说明何时该用别家、何时可以组合。这种"承认并定位竞品"的写法在 README 里很罕见,降低了选型摩擦。
- **把"团队架构"与"运行时配置"显式拆成两个正交子层**:Archon 负责确定性的运行时配置(Runtime-Configuration Factory),Harness 负责团队结构/消息协议/评审关卡(Team-Architecture Factory),两者可串联(用 Harness 设计架构 → 用 Archon 部署运行时)。这是对 multi-agent 工程的一种清晰职责切分。
- **"工厂 vs 零件供应"的比喻**:把 wshobson/agents 这种 182 agents、149 skills 的目录当作"零件仓库",Harness 负责"设计团队、从仓库选件组装"——提示了一种 agent 复用的供应链思路。
- **效果随任务复杂度递增**这一发现具方法论价值:结构化预配置(structured pre-configuration)在简单任务上收益有限,但在专家级任务上收益最大,说明 multi-agent 编排的价值主要兑现在高复杂度场景。
- **诚实披露指标局限**:把"+60%"这种容易被质疑夸大的数字,每次引用都强制配上"作者自测、待第三方复现"的免责声明,并建议用户跑 2-4 周内部 pilot 自测——这种克制对工具营销而言是个正面示范。

## 为什么值得关注

- 它代表了 agent 工具链向"更高抽象层"演进的趋势:从"写单个 agent/skill",到"用一句话生成整支协作团队及其技能栈"。对想快速搭建 multi-agent 协作系统、又不想手写编排样板代码的开发者,这是个低门槛入口。
- 配套生态完整:同作者提供 `revfactory/harness-100`(横跨 10 个领域、共 200 个开箱即用团队 harness、1808 个 markdown 文件)和一篇研究论文,还有 Codex 移植版(SaehwanPark/meta-harness),不只是玩具 demo。
- 应用场景覆盖广(深度研究、全栈网站、网漫制作、YouTube 内容、代码审查、API 文档、数据管线、营销 campaign 等),说明这套"领域描述 → agent 团队"的范式有较强通用性,值得关注其能否成为 Claude Code 上的标准化团队搭建方式。

## 原文要点摘录(精炼)

- 触发词:"Build a harness for this project" / "Design an agent team for this domain" / "Set up a harness"。
- 两种执行模式:**Agent Teams(默认)**用 `TeamCreate + SendMessage + TaskCreate`,适合 2+ 个需要协作的 agent;**Subagents** 直接调用 Agent 工具,适合无需 agent 间通信的一次性任务。
- 关键特性:Agent 团队设计(6 模式)、Skill 生成(带 Progressive Disclosure 渐进式披露以高效管理上下文)、编排(agent 间数据传递、错误处理、协调协议)、验证(触发验证、dry-run、有/无 skill 的对照测试)。
- 安装:可通过 marketplace(`/plugin marketplace add revfactory/harness` 后 `/plugin install harness@harness-marketplace`),或直接把 skills 目录拷到 `~/.claude/skills/harness/`。
- 启用要求:需开实验开关 `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`。
- 论文:Hwang, M. (2026). *Harness: Structured Pre-Configuration for Enhancing LLM Code Agent Output Quality*。
- 官方运行时目前仅限 Claude Code;作者选择"Claude-Code 原生、做深"而非"多运行时、做浅",跨运行时协作在 roadmap 上。
- 许可证:Apache 2.0;当前版本 1.2.0。
