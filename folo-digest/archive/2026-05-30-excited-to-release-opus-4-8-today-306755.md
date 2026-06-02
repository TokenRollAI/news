# Excited to release Opus 4.8 today!

- 来源: Twitter @Alex Albert
- 链接: https://x.com/alexalbert__/status/2060043196655362358
- 分类: ai-progress (score 5)
- 日期: 2026-05-30

> 说明:推文原文因 X 反爬与付费墙(HTTP 402)无法直接抓取,本笔记内容来自对官方公告及多家媒体报道的检索整合(readStatus=web)。

## 一句话要点

Anthropic 在 Opus 4.7 发布仅 41 天后火速推出 Claude Opus 4.8,主打更强判断力、更诚实、可独立工作更久,并同步上线"动态工作流(Dynamic Workflows)"。

## 核心结论

- Opus 4.8 于 2026-05-28 发布,是针对 Opus 4.7 冷遇与用户反馈做出的快速修复型迭代,价格与 4.7 持平。
- 定位关键词:更敏锐的判断力(sharper judgement)、对自身进展更诚实(more honesty)、能比前代独立工作更长时间。
- 早期测试者反馈:更倾向于主动标注不确定性、更少做无证据的论断,语义把握更细腻、回答更自然(Alex Albert 的说法)。

## 新奇观点 / 启发

- "诚实"被作为一项可量化的产品卖点:Opus 4.8 在"亲社会特质"(支持用户自主、以用户最佳利益行事)上创新高,而欺骗等失准行为率明显低于 4.7,接近其迄今对齐最好的 Claude Mythos Preview。
- 节奏异常之快——41 天就出一代,远快于 Anthropic 常规节奏(同期 Sonnet/Haiku 已分别 3 个月、7 个月未更新),侧面印证 4.7 反响不佳促使快速补救。
- 配套的 Dynamic Workflows(研究预览)瞄准"超大模型管理上百并行子代理"的场景:Claude Code + Opus 4.8 可从启动到合并完成数十万行代码级别的代码库迁移,以现有测试套件作为验收标准。
- 提供"effort 控制":claude.ai 与 Cowork 用户可调节 Claude 投入的"努力程度",本质是控制消耗的 token 数。

## 为什么值得关注

- 这是观察大模型迭代从"刷分"转向"靠谱/可信"的一个信号:Anthropic 把对齐、诚实、不确定性表达放到与基准分数同等的传播位置。
- 极快的发布节奏 + 平价策略,反映前沿厂商在竞争压力下对负面反馈的快速响应能力。
- Dynamic Workflows 指向 agentic 工程化的下一步:从单次代码补全走向"代码库规模、可自动验收"的长程自治任务。
- 同时透露最强 Mythos 级模型预览期或将很快结束——其因网络安全顾虑被暂留,安全护栏成熟后将向所有客户开放,值得后续跟踪。

## 原文要点摘录(精炼)

- 发布日期 2026-05-28,距 Opus 4.7 仅 41 天;价格与 4.7 相同。
- 基准提升:Agentic coding 64.3% → 69.2%;带工具的多学科推理 54.7% → 57.9%;fast 模式速度约提升至 2.5 倍。
- 定价:非 fast 模式 $5/百万输入、$25/百万输出;fast 模式 $10/百万输入、$50/百万输出。
- 对齐:失准行为(如欺骗)率显著低于 4.7,接近 Mythos Preview 水平。
- 配套发布 Dynamic Workflows(研究预览);Anthropic 称数周内有望将 Mythos 级模型开放给所有客户。

## 参考来源

- [Introducing Claude Opus 4.8 — Anthropic](https://www.anthropic.com/news/claude-opus-4-8)
- [Anthropic releases Opus 4.8 with new 'dynamic workflow' tool — TechCrunch](https://techcrunch.com/2026/05/28/anthropic-releases-opus-4-8-with-new-dynamic-workflow-tool/)
- [Claude Opus 4.8 is here … better honesty, less deception — The New Stack](https://thenewstack.io/claude-opus-48-release/)
- [Anthropic Releases Claude Opus 4.8 With Dynamic Workflows, Just 41 Days After Opus 4.7 — technology.org](https://www.technology.org/2026/05/29/anthropic-claude-opus-4-8-dynamic-workflows/)
- [AINews: Anthropic raises Series H, releases Opus 4.8 and Dynamic Workflows — Latent Space](https://www.latent.space/p/ainews-anthropic-raises-965b-series)
