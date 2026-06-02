# Rippling 如何在 6 个月内借助 Deep Agents 和 LangSmith 构建生产级 AI

- 来源: BestBlogs.dev - Artificial Intelligence - Score >= 90
- 链接: https://www.bestblogs.dev/en/article/d0be0b5d
- 分类: insight (score 4)
- 日期: 2026-06-02

## 一句话要点

Rippling 在半年内把 AI 从"简单内容摘要"升级为覆盖 HR/IT/财务全平台的生产级智能体，关键做法是从确定性工作流转向 LangChain Deep Agents 架构，并用 LangSmith 全链路 tracing 撑起生产环境的可调试与可靠性。

## 核心结论

- **架构演进是主线**：Rippling 的 AI 之路从最初的内容摘要、确定性 workflow（流程预先写死）逐步转向更灵活的 deep agent 范式——查询到答案的路径不再预先确定，由智能体自主规划多步执行。
- **Deep Agents + LangChain 1.0 是落地基础**：LangChain 1.0 的 middleware 支持、标准化工具定义，以及 deep agents 包，让"子图（sub-graph）和工具从开发视角可以被统一对待"，既简化实现又支撑复杂的上下文管理。LangGraph 提供多步流程的编排层。
- **LangSmith 是生产可观测性的核心**：团队用 LangSmith 做全链路 tracing，可逐步检查生产中智能体的每一步执行。对于"路径不确定"的 agentic 系统，这种内省能力是调试、对比版本、理解行为的关键，团队会花大量时间 review traces。
- **数据底座建在 Databricks 上**：作为智能体查询的"事实来源（source of truth）"。
- **两阶段策略**：第一阶段是用 agent 辅助管理员和员工（payroll 排障、销售简报自动化、面试记录摘要、人才绩效校准等内部增效场景）；第二阶段是把 AI 做成可独立创收的产品。

## 新奇观点 / 启发

- **"子图和工具统一对待"的开发心智**：Deep Agents 把 sub-graph 与 tool 在开发抽象上拉平，是降低 agentic 系统复杂度的一个有效切口——不必为"调用工具"和"调用子流程"维护两套机制。
- **从 workflow 到 deep agent 不是炫技而是必需**：当业务从"摘要"走向"自主排障/校准"时，预先写死流程不再适配，灵活的 agent 范式成为现实驱动而非技术追逐。
- **tracing 不是事后排障工具，而是日常开发工作流**：团队把"读 traces"当成对比版本、理解 agent 行为的常规动作，而非出问题才看，这反映了 agentic 系统开发范式的转变。
- **Talent Signal 产品化思路**：把绩效校准 agent 做成跨研发/支持/销售团队、分析个体产出的独立产品，并接入既有绩效管理体系——内部增效能力可被反向打包为对外创收产品。

## 为什么值得关注

- 这是一个**真实企业级、半年落地、覆盖 HR/IT/财务多业务线**的 LLMOps 案例，对正在评估"workflow vs agent"路线、纠结生产可观测性方案的团队有直接参考价值。
- 它清晰展示了 **LangChain 1.0 / Deep Agents / LangSmith / LangGraph / Databricks 这套技术栈在生产中如何分工协作**，而非单点 demo。
- Rippling 是 Interrupt 2026（5 月 13-14 旧金山）官方案例之一，与 Toyota、Coinbase、Lyft、LinkedIn、Etsy 等同台，可信度较高。

## 原文要点摘录（精炼）

- 演进路径：内容摘要 → 确定性 workflow → deep agent（灵活、路径不预设）。
- 内部 agent 场景：payroll 故障排查、销售简报自动化、面试转录摘要、人才绩效校准。
- 技术栈：LangChain（主框架）+ LangGraph（编排）+ deep agents 包（agentic 化）+ LangSmith（tracing/可观测性）+ Databricks（数据事实来源）。
- LangChain 1.0 的 middleware 与标准化工具定义改善了开发体验。
- LangSmith 用于逐步检查每一步执行、调试、版本对比，是生产可靠性的支撑。
- 产品化案例 Talent Signal：分析个体在研发/支持/销售上的产出，提供全组织绩效校准洞察，集成进现有绩效管理产品。

> 说明：Folo 全文为客户端渲染（content 为空），本笔记基于原文链接的二级汇总与 ZenML LLMOps 数据库等公开案例资料整理；"6 个月"时间线源自标题，公开检索未找到精确佐证，余下要点以可核实信源为准。
