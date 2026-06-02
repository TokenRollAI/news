# Fast mode is available for Opus 4.8

- 来源: Claude (@claudeai)
- 链接: https://x.com/claudeai/status/2060042706844315866
- 分类: ai-progress
- 日期: 2026-05-30

## 一句话要点

Opus 4.8 推出 Fast mode：同一个 Opus 模型、约 2.5 倍出 token 速度，且 fast 模式定价较上代砍掉三分之二，让高吞吐、低延迟场景用得起旗舰模型。

## 核心结论

- Fast mode 不是新模型，而是 Opus 4.8 的一种高速运行配置：输出 token 速度约为常规的 2.5 倍，模型智能与能力完全不变。
- fast 模式定价大幅下调至 10 美元/百万输入 token、50 美元/百万输出 token（上代 Opus 4.7 为 30/150），相当于较此前 fast 定价便宜约 3 倍。
- 折算到单个任务：约 2 倍价格溢价换约 2.5 倍速度，且仍跑在完整 Opus 模型上。
- 接入方式：Claude Code 中通过 `/fast` 命令立即可用；API 访问需排队（claude.com/fast-mode 候补名单），活跃会话有 ↯ 图标标记。
- 常规（非 fast）定价不变：5 美元/百万输入、25 美元/百万输出，模型 ID 为 `claude-opus-4-8`，覆盖 claude.ai、Claude Code、API、Cowork。

## 新奇观点 / 启发

- "降价 + 提速"绑定在一次小版本发布里：以往提速通常意味着换更小、更弱的模型，这次明确强调"同模型、不降智"，把速度从牺牲质量变成可单独购买的维度。
- 成本/延迟解耦的产品思路：把"快"做成一个可选档位（fast）而非默认，让用户按场景自选——交互式 Claude Code 会话适合 fast，长时间批处理用标准定价更省。
- 与本次同发的还有 dynamic workflows（研究预览）：单会话可规划大任务并并行运行数百个子代理（上限 1000），面向代码库迁移等大规模工程，速度提升与并行编排形成组合拳。

## 为什么值得关注

- 对延迟敏感的生产工作负载（实时交互、Agent 链路、人在等输出的编码会话）来说，旗舰模型此前因速度/成本难以落地，fast mode 把这道门槛显著降低。
- 这是模型厂商竞争焦点从"纯智能分数"转向"同等智能下的速度/单位经济性"的信号；Opus 4.8 在 SWE-bench Verified 88.6%、SWE-bench Pro 69.2%、Terminal-Bench 2.1 74.6% 上仅小幅提升，真正的卖点是效率与可用性。
- 隐藏成本提醒：Opus 4.7 引入的新分词器对相同输入可多产生约 35% token，且 4.8 沿用，故从 4.6 直接迁移的团队即便"标价不变"实际成本也可能上升——评估 fast mode 收益时要把这点算进去。

## 原文要点摘录（精炼）

- Fast mode for Opus 4.8：约 2.5 倍输出速度，模型智能不变；不是不同的模型，而是 Opus 的高速配置。
- fast 定价 10/50（输入/输出，每百万 token），较前代 fast 价格便宜约 3 倍。
- Claude Code 内 `/fast` 立即可用；API 需候补（claude.com/fast-mode）；活跃 fast 会话以 ↯ 标记。
- 标准定价不变（5/25），模型 ID `claude-opus-4-8`，发布日 2026-05-28。

---

注：X 原帖正文经 folocli 仅返回报错页、WebFetch 被付费墙（HTTP 402）拦截，本笔记内容主要依据多家媒体报道（Neowin、VentureBeat、MarkTechPost、MacRumors 等）的二手转述整理，关键数字以报道为准。
