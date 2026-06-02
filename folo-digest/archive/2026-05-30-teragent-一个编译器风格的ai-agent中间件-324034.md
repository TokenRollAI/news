# TerAgent：一个编译器风格的 AI Agent 中间件

- 来源：ruanyf/weekly Issues
- 链接：https://github.com/ruanyf/weekly/issues/10134
- 分类：new-tool
- 日期：2026-05-30

## 一句话要点

TerAgent 把"编译器中间层"的思路搬进 AI Agent：用户只描述一个 5 字段的意图结构（TAP IR），由可正交组合的 Compiler 和 Adapter 负责把它编译成不同模型的 Prompt 并发送，同时内置安全沙箱与熔断机制，解决"换模型重写 Prompt"和"安全机制后置"两大痛点。

## 核心结论

- 通过引入类似 LLVM IR 的中间表示 TAP（TerAgent Protocol），将"想让 AI 做什么"（意图）与"怎么组织成 Prompt"（实现）彻底解耦。
- 数据流为：TAPRequest → Compiler → CompiledPrompt → Adapter → Model API，编译与发送两层分离。
- Compiler（编译策略）与 Adapter（HTTP 协议）正交设计，4×3 = 12 种组合零额外代码；新增任一方只需加一个文件并注册一行。
- 安全不再后置，而是作为内建模块（权限解析、沙箱隔离、原子写入、熔断器）前置进设计，防止 AI 在幻觉下执行危险操作。

## 新奇观点 / 启发

- **"编译器视角"看 Agent**：把 Prompt 工程问题抽象为"前端 IR + 后端代码生成"，意图与具体模型表达分离，这是相对常见 Agent 框架（直接耦合 Prompt 模板与模型）的一个新切入角度。
- **针对不同模型的"编译策略"**：Compiler 不只是模板替换，而是对模型特性做适配——GLM 利用近因效应、Claude 用 XML 结构、DeepSeek 走极简，相当于"针对目标架构做代码优化"。
- **"防 AI 自毁系统"定位**：把安全模块设计成阻止"说清理日志却执行 rm -rf"这类幻觉危险操作的防线，7 层权限解析中"同优先级默认拒绝优先于允许"体现了 fail-safe 思路。
- **AI 协作开发本身就是案例**：作者声明代码非手写，由"设计→规划→编码→审查"全流程 AI 生成、人在每关做决策，并用 GLM-5.1 对成品做独立评分（7.4/10），是一种"AI 造 AI 工具"的自我验证实践。

## 为什么值得关注

- 多模型并存已成常态，"换模型即重写 Prompt"是真实工程痛点，TAP IR + 正交解耦提供了一种可复用、可扩展的抽象，值得借鉴其架构思想。
- 把安全/沙箱/熔断作为 Agent 中间件的一等公民前置，对正在构建可执行 Agent（会调用 shell、写文件）的团队有直接参考价值。
- 项目处于早期（v0.0.1 Alpha，Apache 2.0），评分与代码量为作者及 AI 自评，实际成熟度、生产可用性需保持谨慎，适合作为架构灵感而非直接依赖。

## 原文要点摘录（精炼）

- TAP IR 含 5 个字段：meta、context、instruction、constraints、output_format_hint；只描述意图，不关心 Prompt 组织方式。
- Compiler 管编译策略（GLM 近因效应 / Claude XML / DeepSeek 极简），Adapter 管 HTTP 协议（OpenAI 兼容 / Anthropic 原生 / Mock）。
- 安全四件套：7 层权限解析（用户级优先级 100 最高，默认拒绝优先）；3 级沙箱（进程级黑名单+rlimit / Docker / Firecracker 微型 VM）；2PC 原子文件写入（验证写后读契约→写临时文件→原子替换，失败回滚备份）；4 种熔断器（Token 预算、连续失败冷却、延迟告警、进度停滞检测）。
- 技术指标：约 22,207 行 Python（14 子模块、83 文件），测试约 15,071 行（44 文件，测试/源码比 67.9%），声称 0% 空壳（714 个函数全部实现）。
- GLM-5.1 独立评估综合 7.4/10（架构设计 9.0，防幻觉安全 7.5，工程规范 6.5），称其"本质是一个防 AI 自毁系统"。
- 相关链接：GitHub github.com/TerAgent-Project/TerAgent；安装 `pip install teragent`；开发者 @Kiruvex。
