# Build agents, not pipelines（构建 agent，而非流水线）

- 来源：seangoedecke.com RSS feed
- 链接：https://seangoedecke.com/build-agents-not-pipelines/
- 分类：insight（score 4）
- 日期：2026-05-31

## 一句话要点

在程序中用 LLM 只有两种范式——pipeline（控制流写在代码里）和 agent（把工具交给 LLM、让它自己掌控控制流）；除非有硬性约束（上下文受限、成本必须可预测、只能用本地模型），否则默认选 agent，因为 agent 更聪明、更省事、也更经得起未来模型升级。

## 核心结论

- LLM 程序的两种结构本质：**pipeline** 在代码里固定控制流，逐步调用 LLM；**agent** 给 LLM 一组工具，由它自己决定调用顺序与何时收工。类比就是「库 vs 框架」：库给你控制权但要写样板，框架上手快、自带能力但难越界。
- 在「平凡场景」里两者无差别；一旦上下文超过单次 prompt 容量、或需要「先行动再根据结果反应」，二者取舍才变得关键。
- **默认建议用 agent，拿不准时也用 agent。** 作者只见过项目从 pipeline 迁到 agent，没见过反方向迁的。
- 仅在三类硬约束下才选 pipeline：①上下文大小有严格限制；②必须精确预测/限制 GPU 成本；③只能跑本地模型。

## 新奇观点 / 启发

- **可预测 vs 灵活的权衡量化**：单个 LLM 调用可显式设定 reasoning 等级，最坏「变慢」也就 10–20%；而 agent 循环是不可控的，输入数据的细微变化可能让单任务耗时与成本翻倍（2x 甚至更多）。这是 pipeline 唯一真正可控的维度——预算。
- **「RAG 没能解决上下文获取」的复盘**：2023–2024 年许多人以为 RAG（语义嵌入 + 余弦相似度的近邻检索）能一劳永逸解决上下文召回，结果反而「倒退」回让 agent 像人一样做纯文本搜索。原因一针见血：**「找出哪些信息与问题相关」往往和「解决问题本身」一样难**，嵌入相似度根本不够强。
- **对「便宜模型预处理 + 贵模型决策」模式的质疑**：作者认为这类设计常常搬石砸脚——因为「信号往往就在原始数据里」，让廉价模型先汇总反而丢信号，本质还是低估了上下文获取的难度。
- **反驳「workflow 比 agent 更安全」的流行说法**：workflow 只在「预算控制」上更安全；论到「基于 LLM 输出采取行动」的风险，无论你在 tool-call 层还是 pipeline 下一阶段做检查，问题完全一样（要么用代码做可能出错的启发式判断，要么排队等人工审批）。prompt injection 同理——pipeline 也躲不掉，都得净化输入、复核 LLM 触发的动作。
- **agent 更「未来友好」**：模型正被专门训练得更擅长当 agent；且 agent 把更多工作交给 LLM，因此更能吃到模型升级的红利。pipeline 换新模型只会好「一点点」，agent 换新模型可能好「很多」——以至于值得为「当下做不到的任务」预先搭 agent，赌做完时模型已够强。
- **混合架构实例（LLM 大规模监控）**：以 NSA 处理全美邮件「洪流」为例，建议 pipeline + agent 并用——便宜低上下文的 pipeline 对每封邮件跑一遍打标记（随数据量可预测地扩展），再用一队 agent 去深挖被标记项、像人类分析师那样查询和行动（独立扩展，瓶颈在 GPU 与人工审核）。

## 为什么值得关注

这篇文章把当下 AI 工程里最实际的架构抉择（agent vs workflow/pipeline）拆成了一组可操作的决策准则，且与 Anthropic《Building Effective Agents》形成对话——作者认为那篇 2024 年 12 月的经典「workflow 优先」建议已被近一年 agent 的进展部分淘汰。对正在设计 LLM 应用的工程师，它提供了清晰的「何时选哪个」检查清单，并破除了 RAG 万能、workflow 更安全这两个常见迷思。同时它点明了「上下文获取是被严重低估的难题」这一贯穿性洞见，对理解为何编码 agent（Claude Code、Codex、Cursor、Copilot）必然走 agent 路线很有解释力。

## 原文要点摘录（精炼）

- 「用 LLM 编程只有两条路：作为 pipeline，或作为 agent。」即控制流写在代码里，还是交给 LLM 自管。
- pipeline 伪代码：`gather_context → llm_summarize → parse → email_me`；agent 伪代码：构造 `read_data_tool`、`email_tool`，然后 `run_agent(tools: [...])`。
- 「pipeline 更可预测，agent 更灵活。」agent 何时停由 LLM 自己判断，可能几轮也可能上百轮，成本从几分钱到几美元不等。
- 「agent 更聪明。」最成功的 AI 产品（编码 agent）都是 agent，因为编码难到 pipeline 根本搭不出可用方案。
- 上下文获取对 pipeline 远比对 agent 棘手：agent 缺数据可自取，pipeline 只跑一次、所有数据必须事先备齐。给 agent 一个 grep + read file 工具即可；pipeline 则要自己走 AST 或做语义嵌入检索，效果都不如 agent。
- 多模型 pipeline 的「按任务挑模型」优势作者持怀疑态度；即便要分流，也能通过精心的工具设计实现（如 `web_search` 工具内部用廉价模型摘要网页）。
- 小上下文 / 本地模型：agent 必然摄入超量上下文且逐轮累积；frontier API 因大窗口、前 200k token 表现稳、KV 缓存便宜而无碍，但本地模型受 VRAM 限制常停在 32k 甚至 6k token 以下，此时被迫用 pipeline。
- pipeline 只是「略微」更可读（legible）：能追踪它做了什么，但你永远无法确知 LLM 为何那样回应——「这就是用 LLM 编程的代价」。
- 软件设计通则收尾：拿不准时，选更易构建、更可能解决真实问题的方案；将来想换更便宜的 pipeline，至少能拿可用的 agent 设计来对比、做出有依据的决定。
