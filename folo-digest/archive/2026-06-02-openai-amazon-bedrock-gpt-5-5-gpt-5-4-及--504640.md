# OpenAI + Amazon Bedrock：GPT-5.5、GPT-5.4 及 Codex 现已全面上线

- 来源: BestBlogs.dev - Artificial Intelligence - Score >= 90
- 链接: https://www.bestblogs.dev/en/status/2061603059781054878?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item
- 分类: ai-progress (score 4)
- 日期: 2026-06-02

## 一句话要点

OpenAI 前沿模型 GPT-5.5 / GPT-5.4 与编码智能体 Codex 在 Amazon Bedrock 正式 GA，企业可经 AWS 按 token 付费直接调用，处理留在所选 Bedrock 区域内，标志着 OpenAI 结束对 Azure 的独占。

## 核心结论

- GPT-5.5、GPT-5.4 及 Codex 已在 Amazon Bedrock 全面可用（GA），距双方扩大合作约一个月、并在 What's Next with AWS 2026 上预览过。
- 模型经 Bedrock 的新一代推理引擎、通过 Responses API 调用；定价与 OpenAI 一方价格一致（按 token 计费）。
- 定位分工明确：GPT-5.5 面向最难的客户工作负载，GPT-5.4 主打最佳性价比；二者擅长编码、推理、智能体工作流与复杂专业任务。
- Codex 由 GPT-5.5 驱动，所有推理经 Bedrock 的 Responses API 路由，支持 Codex App、Codex CLI 及 VS Code / JetBrains / Xcode 等 IDE 集成。

## 新奇观点 / 启发

- “按 token、无席位许可、无按人头承诺”——Codex 用 token 计费替代传统按开发者席位订阅，并计入既有 AWS 用量承诺，企业采购模型被改写。
- 数据驻留是卖点：所有处理停留在所选 Bedrock 区域内，满足合规客户的数据驻留要求，这是把前沿模型搬进企业护城河的关键。
- Bedrock 新推理引擎在高需求时“排队而非拒绝”请求，并优先保障稳态工作负载，体现面向企业 SLA 的容量调度思路。
- 预告 Daybreak：含 cyber 模型与 Codex Security，瞄准漏洞识别、代码风险评审与修复指导，将安全能力嵌入开发生命周期，可沿用 AWS 现有治理框架落地。
- 调参提示：GPT-5.5 建议从 medium reasoning effort 起步；GPT-5.4 应显式设置 effort，而非依赖其 none 默认值。

## 为什么值得关注

这是 OpenAI 多云战略的标志性落地：2026 年 4 月 28 日 AWS 与 OpenAI 达成约 500 亿美元合作、终结了 OpenAI 与 Azure 的独占关系，本次 GA 是该合作的首个生产级交付。对企业意味着可在熟悉的 AWS 治理、计费与合规体系内直接使用 OpenAI 前沿模型与 Codex，降低多模型采用与数据驻留的门槛；对云竞争格局而言，则是 Azure 之外又一个承载顶级模型的主战场。

## 原文要点摘录（精炼）

- 模型擅长：编码、推理、智能体工作流、复杂专业工作；GPT-5.5 用于最难负载，GPT-5.4 主打性价比。
- 调用方式：Responses API + Bedrock 新一代推理引擎（高性能、可靠、安全）。
- Codex：每周超 400 万开发者使用，用于写/重构/调试/测试/校验大型代码库；由 GPT-5.5 提供推理，面向复杂长周期开发工作流。
- 定价与驻留：按 token 付费，计入既有 AWS 承诺；处理留在所选 Bedrock 区域。
- 区域：GPT-5.5 在 US East (Ohio)；GPT-5.4 在 US East (Ohio) 与 US West (Oregon)；后续将扩展。
- 容量：高需求时请求排队而非拒绝，优先保障稳态工作负载，并快速扩容。
- 未来：Daybreak（cyber 模型 + Codex Security）将上线 Bedrock，服务安全防御团队。
- 背景：基于 2026-04-28 宣布的 AWS x OpenAI 约 500 亿美元合作。
