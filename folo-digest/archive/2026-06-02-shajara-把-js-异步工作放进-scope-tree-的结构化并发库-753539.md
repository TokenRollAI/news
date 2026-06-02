# shajara：把 JS 异步工作放进 scope tree 的结构化并发库

- 来源：ruanyf/weekly Issues
- 链接：https://github.com/ruanyf/weekly/issues/10152
- 分类：new-tool
- 日期：2026-06-02

## 一句话要点

shajara 是一个 JS/TS 结构化并发库，它不替代 Promise，而是给 Promise、回调、定时器、fetch、WebSocket 等异步工作补上一层"生命周期结构"——让每份异步工作都有明确归属（属于哪个 scope）和可预期的收尾（何时取消、何时清理）。

## 核心结论

- shajara 把异步问题的焦点从"怎么 await 一个结果"转向"那些被启动后散落在旁边、没人说得清归属的工作如何管理"：它属于哪个请求/页面/任务？父流程失败时该不该取消？回调晚到还能不能写结果？外部资源何时清理？
- 编程模型基于 JavaScript generator function：用 generator 写 routine，用 `yield*` 标出把控制权交给运行时的点。运行时将所有工作组织成一棵 **scope tree**：
  - `spawn(...)` 在当前 scope 启动一个 process；
  - `branch(...)` 创建 child scope；
  - future、channel、resource、`AbortSignal` 等句柄都归创建它们的 scope 所有；
  - scope 收敛时，先收拢自己拥有的 child scope、process 和句柄，再把最终结果交给等待方（即"结构化收敛"）。
- 失败与取消沿同一套结构传播：child scope 中某个 process 抛错，会先取消该 scope 内其余工作，再让调用方在 `branch(...)` 处收到 `ScopeError`；若某段后台工作的失败不应影响同 scope 其他工作，就在该 process 边界内把错误转成普通结果，而非留到外层 `wait(...)` 再补救。

## 新奇观点 / 启发

- **"结构化收敛"边界**：`branch(...)` 等待的是整个 child scope，而不是入口 routine 的返回值。即便入口 function 早早 return，只要 child scope 里还有 `spawn` 出来的后台 process（如 `writeAuditTrail`），调用方也要等它们全部结束才拿到结果。调用方因此无需手动追踪每个后台任务。
- **把异步边界"放回结构里"而非简化调用**：库明确表态目标不是把异步代码写短，而是给异步工作明确归属和可预期收尾——这是对结构化并发理念（如 Python Trio 的 nursery）在 JS 生态的一次具体落地。
- **与现有异步代码的桥接 API 设计完整**：
  - `until(...)` 把已有 Promise 带入 routine 控制流；
  - `all(...)` / `race(...)` 表达并发组合，其中 `race(...)` 在返回胜出值前会取消未胜出的 routine；
  - `completer(...)` / `feed(...)` 分别把回调的一次性结果、连续事件桥接成 future / channel；
  - `abortSignal(...)` 把原生 `fetch(...)` 等 API 的取消绑定到当前 scope；
  - `resource(...)` 让 WebSocket 等外部资源附着到所属 scope，并在 scope 释放时运行清理逻辑。
- 文档站附带 **Flow Explorer**，可用流程图回放 single spawn、future 完成、scope 拥有的工作、fork/join、失败触发取消、恢复边界、有界 channel 等场景——把抽象的 scope tree 行为可视化。

## 为什么值得关注

- JS 异步生态长期缺乏"工作归属 + 自动取消 + 资源清理"的统一结构，开发者常靠手动管理 `AbortController`、散落的 cleanup 和 try/finally。shajara 借鉴结构化并发，用 generator + scope tree 给出了一套系统化方案，对处理"一个请求/页面派生大量后台任务且需要可靠取消与清理"的场景很有参考价值。
- 用 generator + `yield*` 而非 async/await 作为载体，是相对少见的选型，使运行时能在 yield 点插桩接管控制（取消、调度、归属），值得作为"如何在 JS 实现可取消协作式并发"的研究样本。
- 文档分 Guides / Topics / Concepts 三层并提供中英双语与交互式 Flow Explorer，对学习结构化并发概念本身也有教学价值。

## 原文要点摘录（精炼）

- 定位："它不是 Promise 的替代品，而是给 Promise、回调、定时器、fetch、WebSocket 等异步工作补上一层生命周期结构。"
- 关注点："shajara 关注的不是把异步调用写短，而是让异步工作有明确归属和可预期的收尾。"
- 示例：`saveProfileScope` 入口 routine 很快返回，但 `branch(...)` 等待整个 child scope，因此调用方在内部 `spawn` 的 `writeAuditTrail`（sleep 30）结束后，才拿到 `"profile saved"`。
- 失败处理：process 抛错时 scope 先取消其余工作，再在 `branch(...)` 位置抛 `ScopeError`；不希望影响兄弟工作时，在 process 边界内将错误转为普通结果。
- 链接：项目 github.com/iplaylf2/shajara；文档 iplaylf2.github.io/shajara；NPM 包 `@shajara/host`。
