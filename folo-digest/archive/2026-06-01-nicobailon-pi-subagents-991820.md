# nicobailon/pi-subagents

- 来源: Trending repositories on GitHub today · GitHub
- 链接: https://github.com/nicobailon/pi-subagents
- 分类: new-tool
- 日期: 2026-06-01

## 一句话要点

pi-subagents 是为 Pi 编码代理打造的"子代理委派"扩展：装好后只需用自然语言就能让父会话拆出专注的子代理去做代码评审、调研、实现、并行审计等任务，并把结果带回，核心卖点是异步/并行编排、严格的父子边界隔离和零配置上手。

## 核心结论

- pi-subagents 让 Pi（父会话）把工作委派给"专注的子代理"——每个子代理是带有独立职责的子 Pi 会话。父会话启动子会话、下达任务、取回结果，前台运行在对话流里实时流式呈现，后台运行可稍后查看。
- 设计哲学是"零配置 + 自然语言驱动"：装完 `pi install npm:pi-subagents` 即可用，无需创建 agent、写配置或学斜杠命令。是否调用子代理、用哪个、是否串行/并行，全由 Pi 自行判断。
- 内置一整套现成专家代理（scout 代码侦察、researcher 联网调研、planner 出实现方案、worker 落地实现、reviewer 评审、context-builder 构建上下文、oracle 提供"第二意见"、delegate 通用委派），覆盖"理解代码→核实外部事实→规划→实现→评审→高风险决策"的完整链路。
- 提供成熟的编排能力：串行链（chain）、并行组（parallel）、后台运行（--bg）、分叉会话（--fork），以及可复用的保存式 workflow 模板。

## 新奇观点 / 启发

- **"委派工具"而非"自动后台进程"**：安装扩展不会自动起一个后台 reviewer，它只是给 Pi 一个委派工具。要"每次实现后都评审"，必须显式写进 prompt 或项目指令。这与很多人想象的"自动化代理"不同，强调可控性。
- **强制的父子安全边界**：子会话默认不会拿到 pi-subagents skill，也不注册 subagent 工具，并被告知"你不是父编排者，不得自行派生子代理"。分叉上下文会过滤掉父级专属的编排指令、斜杠/状态/控制消息和历史 subagent 工具调用记录，但保留普通对话和无关工具调用。只有当某代理的内置工具显式包含 subagent 时，它才拿到受限的"child-safe"派生工具，且受 maxSubagentDepth 约束。这套"防止子代理失控扇出"的设计很有借鉴价值。
- **产物与截断管理**：每步可配 `output=context.md` 落盘，`outputMode=file-only` 只返回简洁的文件引用而非全文，避免把大产物塞回上下文。`reads=a.md+b.md` 让代理执行前先读文件——本质是在做上下文工程，把"该看什么、该写什么"显式化。
- **可选 pi-intercom 伴生包做"双向回话"**：装上后子代理可通过 `contact_supervisor` 私有通道向父会话回话（`need_decision` 阻塞性决策 / `progress_update` 非阻塞更新），让后台子代理在"卡住或需要产品决策"时来问而不是瞎猜。这是对"长时间自治运行易跑偏"问题的务实应对。
- **推荐的编排模式是"脚手架"而非运行时模式**：建议把 clarify → planner → worker → fresh reviewers → worker 当作父代理的引导循环，而不是固化的工作流引擎。背后理念是编排应是"父代理的指导"，保持灵活。
- **后台运行不要轮询**：文档明确指出后台任务是 detached 的，父代理若无事可做应直接结束回合，而不是 sleep 或 status 轮询——Pi 会在完成时主动投递结果。这一"反轮询"约定值得所有异步代理框架参考。

## 为什么值得关注

- 它把"多代理协作/子代理委派"这一 2025-2026 年的热门方向，做成了一个轻量、可直接安装、自然语言驱动的扩展，近 1900 stars 说明社区认可度较高。
- 对正在搭建自己的多代理/编排系统的人，它在三个棘手问题上给出了可参考的工程答案：（1）如何防止子代理无限递归扇出（深度限制 + 默认不下发 subagent 工具 + 边界指令）；（2）如何控制上下文膨胀（file-only 产物、显式 reads、分叉上下文过滤）；（3）如何让长时后台任务在需要时回话而非瞎猜（intercom + contact_supervisor）。
- 内置代理的"角色分工 + 默认继承当前默认模型、可按角色 override 模型/思考等级/fallback"的配置设计，对实际生产中"不同任务用不同性价比模型"的需求很贴合（如 reviewer 固定用 sonnet，其余沿用默认）。

## 原文要点摘录（精炼）

- 安装：`pi install npm:pi-subagents`，这是唯一必需步骤，其余都可选。
- 上手即用，自然语言示例：`Use reviewer to review this diff.` / `Ask oracle for a second opinion on my current plan.` / `Run parallel reviewers: one for correctness, one for tests, and one for unnecessary complexity.`
- 内置代理：scout（本地代码侦察）、researcher（带来源的联网调研，需 pi-web-access）、planner（只读+出计划，不改代码）、worker（实现、校验、遇未批准决策会升级而非瞎猜）、reviewer（评审+小修）、context-builder（更强的规划前上下文准备，产出 context.md / meta-prompt.md）、oracle（行动前的第二意见，挑战假设、不改文件）、delegate（轻量通用委派）。
- 经验法则：理解代码前用 scout，信任外部事实前用 researcher，大改动前用 planner，实现用 worker，检查用 reviewer，决策本身有风险时用 oracle。
- 直接命令：`/run <agent>`、`/chain a "t1" -> b "t2"`、`/parallel a -> b`、`/run-chain <chainName> -- <task>`、`/subagents-doctor`（只读诊断）。
- 每步内联配置：`[output=..., outputMode=file-only, reads=a+b, model=..., skills=..+.., progress]`；可用 `output=false/reads=false/skills=false` 显式禁用。
- 运行修饰符：`--bg` 后台、`--fork` 从父会话当前 leaf 分叉出真实分支会话，可组合。
- 状态查看：`subagent({ action: "status" })` 或带 id 查具体运行；并行/链式运行在状态树中保留分组形态，失败/暂停的代理与已完成的并列可见。
- 模型 override 示例（持久化，钉住 reviewer 用 anthropic/claude-sonnet-4、thinking high、fallback openai/gpt-5-mini）写在 `~/.pi/agent/settings.json`（用户级）或 `.pi/settings.json`（项目级）的 `subagents.agentOverrides` 块。
- 代理定义：带 YAML frontmatter 的 markdown 文件；优先级 builtin < 用户(`~/.pi/agent/agents`) < 项目(`.pi/agents`)，同名时项目覆盖；兼容 legacy `.agents/`，`.pi/agents/` 优先。
- 可选快捷模板：`/parallel-review`、`/review-loop`、`/parallel-research`、`/parallel-context-build`、`/parallel-handoff-plan`、`/gather-context-and-clarify`、`/parallel-cleanup`；给 `/parallel-review` 或 `/parallel-cleanup` 加 `autofix` 可只应用综合后值得做的修复。
