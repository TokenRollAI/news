# GPT-5.5 在编码上超越 Claude Sonnet 的 SWE-Bench 讨论

- 来源: Twitter @Peter Steinberger
- 链接: https://x.com/steipete/status/2059606752274866617
- 分类: ai-progress (score 3)
- 日期: 2026-05-30

> 说明: 推文原文无法直接抓取（folocli 返回 X 的脚本加载失败页，WebFetch 返回 402 Payment Required）。以下内容基于摘要与网络检索到的背景资料整理，未能逐字还原原帖正文。readStatus = web。

## 一句话要点

开发者圈对“GPT-5.5 编码已超越 Claude”的直觉，与厂商自报的 SWE-Bench 分数互相印证又互相打架——分数能信，但要看是哪个榜、谁的脚手架、什么算力配置。

## 核心结论

- GPT-5.5（2026-04-23 发布，代号 Spud，OpenAI 自 GPT-4.5 以来首个完全重训的基座模型）在 SWE-Bench Verified 上以厂商自报 88.7% 登顶，略高于 Claude Opus 4.7 的 87.6%，明显高于 Claude Sonnet 4.6 的 79.6%。
- 但在更难、污染更少的 SWE-Bench Pro 上格局反转：Opus 4.7 以 64.3% 领先 GPT-5.5 的 58.6%。也就是说“超越”高度依赖于看哪个基准。
- Steinberger 一贯的立场是：基准分数抓不住真正的差异。他更看重模型与 harness 拿到 prompt 后采取的策略——Codex/GPT-5 系会先读更多仓库文件、对不合理请求更会推回，而 Claude 类 agent 更“急于动手”。
- 厂商自报数（约 88%）与独立评测（vals.ai 自建脚手架约 82%）存在显著落差，说明脚手架与评测方法对结果的影响不亚于模型本身。

## 新奇观点 / 启发

- “Verified vs Pro 反转”是关键信号：1.1 分的 Verified 领先（GPT-5.5）实战意义，远不如 5.7 分的 Pro 差距（Opus），因为 Pro 任务更难、更不易被训练数据污染。
- 这一档位的 Verified 分数应当被高度怀疑：几乎每家前沿实验室都可能训练过或接近过这些数据，Anthropic 自己也承认在相关 SWE-Bench split 上有记忆信号。把任何 Verified/Pro 数字当方向性信号，而非可信测量。
- Anthropic 此前用于刷高分的方法（多次并行尝试 + 拒绝采样 + 内部打分模型选优）属于“实验室最佳条件”，与独立测试者用标准化 prompt 测出的“开箱即用”性能不是一回事。
- 榜单已经“按任务碎片化”：Sonnet 4.6 赢在写作质量与专业任务且性价比高（$3/$15，比 Opus 便宜 5 倍），GPT-5.5 赢在 agentic 编码与终端工作流，没有单一“全能王”。

## 为什么值得关注

- 这是“开发者直觉 vs 官方基准”这一长期张力的又一个典型案例：社区早就觉得某模型编码更强，而厂商基准报告反而成了被质疑的对象。
- 对实际选型有直接指导：不要只看头条 Verified 数字，要结合任务类型（Verified 偏简单/Pro 偏难）、评测脚手架（厂商 vs 独立）、以及成本（Sonnet 的价值定位）来决定用哪个模型。
- 提醒读者：在预算受限的真实场景下，两家模型的实际差距远比官方发布稿暗示的要小。

## 原文要点摘录（精炼）

- 推文围绕“开发者长期怀疑 GPT-5.5 编码能力超越 Claude Sonnet”，并对 SWE-Bench 报告提出质疑。
- 配套背景（检索所得）：GPT-5.5 SWE-Bench Verified 自报 88.7%、Terminal-Bench 2.0 82.7%，领跑 Artificial Analysis 智能指数；但 SWE-Bench Pro 落后 Opus 4.7。
- 核心态度：基准是方向性参考而非真相；脚手架、算力配置、可能的数据污染都会扭曲分数，真正区别在模型在真实仓库中的行为策略。
