# Last Week in AI #341 - Musk 败诉、谷歌 IO、OpenAI 解 Erdős

- 来源: Last Week in AI
- 链接: https://lastweekin.ai/p/last-week-in-ai-341-musk-loses-to
- 分类: ai-progress (score 4)
- 日期: 2026-05-30

## 一句话要点

本期 AI 周报集中呈现两条主线：OpenAI/谷歌正以惊人速度推进商业化与前沿能力（IPO、Gemini 全家桶、AI 攻克数学难题），而 Musk 的 xAI 则陷入诉讼失利、人才流失与产品落后的多重困境。

## 核心结论

1. **Musk 诉 OpenAI 案彻底败诉**：2026 年 5 月 18 日，加州奥克兰联邦陪审团不到两小时即一致驳回 Musk 对 OpenAI、Altman、Brockman 的 1500 亿美元诉讼，理由是违反诉讼时效（Musk 早在 2021 年就知情，却拖到 2024 年才起诉）。法官 Yvonne Gonzalez Rogers 全案驳回。庭审还反向曝光 Musk 自身污点：他曾让 Karpathy、Sutskever 等 OpenAI 研究员无偿为 Tesla 工作，并在 2017 年试图独揽 OpenAI 营利结构的控制权。

2. **OpenAI 扫清 IPO 障碍**：判决两天后，OpenAI 确认正秘密筹备向 SEC 提交 IPO，目标 2026 年秋上市，承销商为高盛与摩根士丹利。当前私募估值 8520 亿美元，IPO 时或达 1 万亿美元；年化收入约 300 亿美元，累计融资超 1800 亿美元，但仍在历史级烧钱且错过内部营收/用户目标。

3. **谷歌 I/O 2026 全面反扑**：重建的 Gemini app（"Neural Expressive" 设计）、Gemini 3.5 Flash（成本仅同类 1/3-1/2，已成 Gemini app 与搜索默认模型）、24/7 云端个人智能体 Gemini Spark（独立虚拟机运行、原生集成 Gmail/Workspace、可用专属邮箱直接发邮件）、anything-to-video 模型 Gemini Omni、Antigravity 2.0（桌面/CLI/SDK，顶配从 250 降到 200 美元）、Genie 3 接入街景做世界模型仿真等。

4. **AI 攻克数学难题进入新阶段**：OpenAI 内部通用推理模型推翻了平面单位距离问题（Erdős 1946 年提出）的一个核心猜想，菲尔兹奖得主 Gowers 称其为"AI 驱动数学的里程碑"。谷歌 DeepMind 的 AlphaProof Nexus（Gemini 3.1 Pro + Lean 形式化验证）以每题几百美元成本自主解出 353 个开放 Erdős 问题中的 9 个、492 个 OEIS 猜想中的 44 个。但陶哲轩提醒 AI 在 Erdős 问题上整体成功率仅 1-2%，集中在简单题。

5. **xAI/SpaceX 困境**：SpaceX 5 月 20 日递交 S-1，估值 1.75-2 万亿美元，拟募 750 亿美元（含吞下后的 xAI）；2025 年营收 187 亿美元但净亏 49 亿。Grok 年化订阅收入仅 2.7 亿美元（OpenAI 240 亿、Anthropic 300 亿），11 名 xAI 联创全部离职，50+ 人才流向 Meta 和 Thinking Machines。SpaceX 据传计划 IPO 后约 30 天以 600 亿美元收购 Cursor。

## 新奇观点 / 启发

- **诉讼时效成关键，而非是非曲直**：Musk 输不是因为指控不成立，而是"知情太久才起诉"。这提示企业治理纠纷中程序性时限的杀伤力。
- **AlphaProof Nexus 的反直觉发现**：事后分析显示，即便最简单的 agent（只有 LLM + 编译器反馈循环）也能解出全部 9 个 Erdős 问题——意味着复杂 agent 架构未必是关键，符号反馈闭环本身就足够强。
- **AI 数学的文化隐患**：数学家 Melanie Wood 警告 AI 不引用既有文献可能构成"职业渎职"，这是 AI 进入学术界后社区急需建立的新规范。
- **教宗利奥十四世发布 AI 通谕**：4.23 万字的《Magnifica Humanitas》是天主教对 AI 最全面的神学声明，宣布"正义战争"理论因 AI 战争而"过时"，主张不可将致命决策交给 AI——并由 Anthropic 联创 Chris Olah 陪同发布，形成宗教伦理与 Trump 去监管路线的直接冲突。
- **Cursor 同时被 SpaceX 收购又被 xAI 警告**：xAI 警告员工限制与 Cursor 员工接触，而母公司 SpaceX 却计划收购它，折射 Musk 体系内部的矛盾与对自研编码 agent（Grok Build，300 美元/月）信心不足。

## 为什么值得关注

- **行业格局拐点信号**：OpenAI 与 SpaceX 同期冲刺史上最大规模 IPO 之一，标志着前沿 AI 从"烧钱研发"转向资本市场检验。估值与亏损的巨大反差（OpenAI 万亿估值/历史级烧钱、SpaceX 2 万亿估值/年亏 49 亿）是判断泡沫与否的核心观察点。
- **xAI 的衰落是竞争分化的缩影**：Grok 收入比对手低两个数量级、政府用例几乎为零、人才被对手吸走，说明前沿模型竞赛的护城河正在固化，落后者难以靠资本追赶。
- **AI 攻克 80 年数学难题**意味着模型在严肃创造性推理上跨过门槛，但"成功率 1-2%、集中于简单题、缺乏真正新理论"的清醒评估同样重要，避免被里程碑叙事误导。
- **Take It Down Act 全面生效**：要求平台 48 小时内删除非自愿亲密影像（含 AI deepfake），违者每次罚超 5.3 万美元；但 EFF 等担忧其可能沦为审查工具且对大违规者是"纸老虎"，是 AI 内容治理的关键判例方向。

## 原文要点摘录（精炼）

- Musk 案：陪审团 9 人不到 2 小时一致裁定，时效抗辩（违反慈善信托 2 年、不当得利 3 年）成立；庭审 3 周、20+ 证人含 Nadella、Sutskever。
- OpenAI IPO：CEO Altman 希望 9 月可上市，CFO Sarah Friar 强调"准备好才上市"。
- 谷歌 I/O：Gemini 3.5 Pro 暂留内部下月发布；Gemini Omni 首发 Omni Flash 生成 10 秒视频，登陆 Gemini app/YouTube Shorts/Google Flow；新增 Pics 设计 app（Nano Banana 2 驱动）对标 Canva。
- 数学：OpenAI 5 月 20 日宣布；DeepMind AlphaProof Nexus 还解决了一个 15 年悬而未决的代数几何问题。
- deepfake 检测：谷歌将 SynthID 水印验证扩展到 Chrome 与搜索并支持 C2PA；OpenAI 同时采用 C2PA 元数据与 SynthID。
- 其他发布：OpenAI Codex 进入 ChatGPT 移动端可远程控制；Cursor Composer 2.5 以低成本匹敌 Opus 4.7/GPT-5.5；ChatGPT for PowerPoint；Spotify 推 AI 翻唱/remix 及对标 NotebookLM 的播客 app；Figma 加 AI 助手；Stability AI 发布可生成 6 分钟歌曲的音频模型；Greg Brockman 接管 OpenAI 产品线，整合 ChatGPT/Codex/API 准备"超级 app"；OpenAI-Apple 合作生变，OpenAI 拟对 Apple 采取法律行动。
