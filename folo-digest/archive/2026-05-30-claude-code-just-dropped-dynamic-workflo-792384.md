# Claude Code just dropped "dynamic workflows"

- 来源: Twitter @GREG ISENBERG
- 链接: https://x.com/gregisenberg/status/2060072130339873093
- 分类: new-tool
- 日期: 2026-05-30

## 一句话要点

Claude Code 推出"动态工作流"(dynamic workflows):一条指令就能拉起几十到上百个并行子智能体协同工作并互相校验,把人类可一次性交付的工作单元从"单个文件"放大到"整个工程/项目"。

## 核心结论

- 动态工作流于 2026-05-28 随 Claude Opus 4.8 一同发布,目前为 research preview,覆盖 Claude Code 各端及主流云平台。
- 它会把一个大任务自动拆解为多个子任务,交给数十至上百个并行子智能体在同一会话中执行,并在给出最终结果前对各子结果进行交叉校验。
- 两种触发方式:
  1. 直接对 Claude 说 "create a workflow"(例:"create a workflow to audit all authentication checks in our codebase")。
  2. 在 effort 菜单里打开新设置 **ultracode**——它把 effort 级别设为 xhigh,并让 Claude 自行判断何时调用工作流(无需再用 "create a workflow" 措辞)。
- 官方建议配合 **auto 模式**:否则一个跑上百个子智能体的工作流若每步都卡在权限确认弹窗,就失去了并行的意义。
- 首次触发工作流时,Claude Code 会先展示即将运行的内容并请用户确认。
- 套餐差异:Max/Team 用户及 API 调用默认开启;企业版需管理员启用。亦支持 Claude API、Amazon Bedrock、Vertex AI、Microsoft Foundry。

## 新奇观点 / 启发

- **工作单元的"升维"**:Greg 的核心观察是"可托付的工作单元从一个 file 跳升到整个 entire(工程)"——这是人机协作粒度的范式变化,而非单纯的速度提升。
- **自我校验的并行架构**:子智能体之间会"check each other's work",把质量控制内建到并行流程里,而不是事后人工审。
- **ultracode = xhigh effort + 自动决策**:新设置不是单纯调高算力,而是把"是否值得动用重型工作流"的判断权交给模型,降低用户决策负担。
- **重型任务的真实成本曲线**:token 消耗大幅高于普通会话被官方明确定义为"预期行为而非 bug"——上百个子智能体跑数小时,算力消耗自然成比例增长。建议从小范围任务起步以了解用量。

## 为什么值得关注

- 这是 AI 编码工具从"辅助写代码"走向"承接工程级长周期任务"的标志性一步,直接影响开发者如何切分与外包工作。
- 典型场景已超出日常补全:全代码库 bug 狩猎、性能剖析驱动的优化审计、并行搜索+逐条独立验证的安全审计、auth/输入校验/不安全模式的全库加固,以及跨数千文件的大型迁移与现代化(框架替换、API 弃用、语言移植)。
- 标杆案例:Jarred Sumner 用动态工作流把 Bun 从 Zig 移植到 Rust——约生成 75 万行 Rust 代码,通过了 99.8% 的现有测试套件,从首次提交到合并据称仅用 11 天。这类数字给出了"工程级 AI 工作流"可达上限的具体参照。
- 对成本敏感的团队是双刃剑:能力越界提升的同时 token 开销显著上升,需要新的预算与用量管理思路。

## 原文要点摘录(精炼)

- Greg Isenberg 推文要旨:"Claude Code 刚发布了 dynamic workflows,挺酷。你输入 'create a workflow',或在 effort 菜单打开 'ultracode',它就会拉起上百个互相校验工作的并行智能体。可托付的工作单元从一个文件跳升到整个工程。"
- 官方定位:任务自动拆分 → 数十至上百并行子智能体 → 结果交叉校验 → 输出最终答案。
- 启用路径:auto 模式 + ("create a workflow" 或 ultracode/xhigh);首次运行需确认;token 用量高属预期。
- 文档:code.claude.com/docs/en/workflows

> 备注:原推文页面(x.com)直接抓取受限(folocli 返回 X 错误页,WebFetch 返 402),本笔记内容基于 Web 搜索获取的推文转述与 Anthropic 官方发布信息整合而成。
