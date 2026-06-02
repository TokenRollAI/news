# Introducing dynamic workflows in Claude Code(Claude Code 推出动态工作流)

- 来源:Claude Blog
- 链接:https://claude.com/blog/introducing-dynamic-workflows-in-claude-code
- 分类:ai-progress(score 4)
- 日期:2026-05-30(原文发布于 May 28, 2026)

## 一句话要点

Claude Code 新增"动态工作流"(dynamic workflows):Claude 能自行编写编排脚本,在单次会话里调度数十到上百个并行子代理(subagents),把原本要按季度规划的工程任务压缩到几天内端到端完成,并在交付前自我校验。

## 核心结论

- 动态工作流让 Claude 端到端承接单次单代理难以胜任的超大任务,典型场景包括:跨整个服务/仓库的 bug 排查、触及数百文件的迁移、需要从多角度被压力测试的方案评估。
- 工作机制:接到 prompt 后 Claude 动态规划 → 拆分子任务 → 把工作 fan-out 给并行子代理 → 结果在合入前先被校验 → 最终汇成一个协调一致的答案。多个代理从独立角度切入,另一些代理则尝试反驳前者的结论,持续迭代直到答案收敛——这正是单次推理做不到的地方。
- 已在 Claude Code CLI、桌面端、VS Code 扩展中以 research preview 形式上线,覆盖 Max / Team / Enterprise(需管理员开启)套餐,以及 Claude API、Amazon Bedrock、Vertex AI、Microsoft Foundry。
- 重要代价:动态工作流的用量(token 消耗)显著高于普通 Claude Code 会话,官方建议先从小范围、限定范围的任务起步以体会用量。

## 新奇观点 / 启发

- "编排发生在对话之外":协调逻辑独立于对话上下文,因此任务再大计划也不跑偏,适合可延续数小时甚至数天的长时运行任务。
- 进度断点续跑:运行过程中持续保存进度,任务被中断后从断点继续而非从头重来——这是把"长任务"工程化的关键能力。
- "对抗式收敛"是核心方法论:不是一次性产出,而是让代理互相反驳、反复迭代直到收敛,以逼近单次推理无法达到的质量。
- 新设置 `ultracode`:在 effort 菜单中开启,把 effort 级别设为 xhigh,并让 Claude 自动决定何时启用工作流。建议配合 auto mode 使用。
- 真实案例(Anthropic 内部):把一个 Zig 代码库移植到 Rust——先用代理逐个映射 Zig struct,再让数百个代理并行把每个 .zig 文件写成行为等价的 .rs 端口,每个文件配两名 reviewer;随后 fix loop 驱动构建与测试直到全绿;移植落地后还有一个"过夜工作流"去消除多余的数据拷贝并为每处改动单独开 PR 供最终评审。

## 为什么值得关注

- 这是从"单代理一次性补全"到"多代理可编排、可校验、可续跑的工程系统"的范式转变,直接对标过去需数周的复杂遗留代码库工程(大规模迁移、全仓审计)。
- 启用策略与成本治理值得留意:Max/Team 及 API 默认开启;Enterprise 发布时默认关闭、由管理员开启;首次触发工作流时 Claude Code 会展示即将运行的内容并要求确认;组织管理员可通过 managed settings 禁用。对于评估团队级 AI 编码投入与 token 预算的人来说,这是直接影响成本与风控的设计点。

## 原文要点摘录(精炼)

- "Claude dynamically writes orchestration scripts that run tens to hundreds of parallel subagents in a single session, checking its work before anything reaches you."
- 两种启动方式:① 直接让 Claude "Create a workflow";② 打开 `ultracode` 设置(effort=xhigh,自动决定是否用工作流)。
- 适用场景示例:跨代码库 bug 猎杀、profiler 引导的优化审计、安全审计——Claude 并行搜索服务/仓库,再运行独立校验。
- 机制要点:动态规划 → 拆子任务 → 并行 fan-out → 合入前校验 → 汇成单一协调答案;代理从独立角度切入,其他代理反驳,迭代至收敛。
- 长时与韧性:为并行、可延续数小时到数天的长任务而建;进度随运行保存,中断后续跑;协调发生在对话之外,任务再大计划不跑偏。
- 成本与控制:用量明显高于普通会话;首次触发需用户确认;管理员可通过 managed settings 关闭。
