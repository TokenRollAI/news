# We put a lot of work into calibrating thinking effort for Opus 4.8

- 来源: Twitter @Alex Albert
- 链接: https://x.com/alexalbert__/status/2060052259581669871
- 分类: ai-progress (score 3)
- 日期: 2026-05-30

> 说明: X 原文受反爬/付费墙限制(folocli 返回脚本加载失败页,WebFetch 返回 402),无法取得推文逐字原文。以下内容基于 Folo 摘要,并结合 Anthropic 官方文档与多篇 Opus 4.8 发布评测交叉印证后整理,标注为 web。

## 一句话要点

Anthropic 在 Opus 4.8 上对「thinking effort(思考强度)」做了大量校准工作,使各档位行为更可靠,并公开征集模型「想太多 / 想太少」的具体例子以继续打磨。

## 核心结论

- Opus 4.8 的最大行为升级之一是 reasoning effort(推理强度)校准:相比 4.7,各 effort 档位在多领域的表现更可靠、更可预测。
- 官方(Alex Albert,Anthropic 开发者关系负责人)发帖,主动向社区征集 over-thinking(过度思考,浪费 token)与 under-thinking(思考不足,推理浅)的真实案例,作为后续迭代的输入。
- effort 已成为这一代模型最关键的「调节旋钮」,其重要性超过以往任何一代 Opus——升级后应主动实验调参,而不是靠改写 prompt 绕过。

## 新奇观点 / 启发

- effort 档位的 token 分配相对 4.7 被重新标定:medium 略增思考、high 略减、xhigh 大幅增加;default 为 high。
- 「严格遵守低档位」是把双刃剑:low/medium 会严格把工作范围限定在被要求的内容上,延迟和成本更优,但中等复杂任务在低档位下有 under-thinking 风险。官方建议——若推理显得肤浅,应直接调高 effort(high/xhigh),而不是用 prompt 绕过;若因延迟必须保持低档,则加针对性提示(如「这是多步推理任务,请先仔细想清楚再回答」)。
- adaptive thinking(自适应思考)是抑制 over-thinking 的核心机制:模型按「每一轮」自行判断是否需要推理——简单查找/短 agent 步骤直接回答,复杂多步问题才先推理,从而在同一 effort 档位下减少浪费的思考 token。
- 4.7/4.8 上 adaptive thinking 已是唯一受支持的思考模式;手动 `thinking: {type:"enabled", budget_tokens:N}` 被弃用(传入会报 400),改为 `thinking:{type:"adaptive"}` + `effort` 参数。
- 把「校准思考强度」当成一项需要持续投入的工程问题,并公开向用户众包失败样本,这种「发布即征集反馈打磨」的姿态本身值得关注。

## 为什么值得关注

- 对所有用 Claude 做编码/agent 的开发者而言,这是直接的实操指引:从 4.7 迁移到 4.8 后,行为差异主要来自 effort 重标定,需要主动重新调档(编码/agent 建议起步 xhigh,智能敏感任务至少 high,max 易过度思考且边际收益递减)。
- 反映了前沿模型在「智能 vs. 延迟/成本」上的权衡正从「固定思考预算」转向「每轮自适应决策」,是推理型模型产品化的一个方向性信号。
- 官方公开征集 over/under-thinking 例子,意味着思考强度校准仍是开放难题——也是普通用户能直接影响模型迭代的少数切入点之一。

## 原文要点摘录(精炼)

- 推文核心:团队为 Opus 4.8 的 thinking effort 校准投入了大量工作;欢迎大家提交模型「想太多」或「想太少」的例子。
- 配套官方文档要点(交叉印证):
  - effort 默认 high,提供 xhigh、max;高档位更易耗尽 max_tokens,建议预留较大输出预算(如起步 64K)。
  - adaptive thinking 在内部评测中可靠优于固定预算的 extended thinking,尤其在「双峰」任务与长程 agent 工作流上。
  - 低/中档位严格按要求限定范围 → 延迟低但有 under-thinking 风险;遇浅推理应提升 effort 而非改 prompt。
