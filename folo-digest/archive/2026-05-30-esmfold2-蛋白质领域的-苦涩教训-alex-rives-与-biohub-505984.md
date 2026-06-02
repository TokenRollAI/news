# ESMFold2：蛋白质领域的"苦涩教训"——Alex Rives 与 BioHub

- 来源: BestBlogs.dev - Artificial Intelligence (Score >= 90)
- 链接: https://www.bestblogs.dev/en/article/ba8708ad （转载自 Latent Space: https://www.latent.space/p/esmfold2）
- 分类: ai-progress
- 日期: 2026-05-30

## 一句话要点

BioHub 开源 ESMFold2：抛弃 AlphaFold 赖以为生的 MSA（多序列比对）这一人工归纳偏置，仅靠在 28 亿蛋白序列上的大规模无监督预训练 + 推理时算力，便在多项基准上超越 AlphaFold3——这是 Sutton "苦涩教训" 在蛋白质领域的又一次应验。

## 核心结论

- ESMFold2 由 Alex Rives 及 ESM 团队在 BioHub 发布（BioHub 收购了 Rives 主导的 EvolutionaryScale，他现任 BioHub 科学负责人）。这是从 ESM-1 → ESM2 → ESM3 → ESMC 一路扩展蛋白质语言模型的延续。
- 路线之争的本质：AlphaFold2/3 把 MSA（多序列比对）作为关键归纳偏置——聪明但有天花板，对缺乏同源序列的领域（如抗体）尤其受限。ESMFold2 完全跳过 MSA，用类 BERT 的 Transformer 在海量蛋白多样性上学习一个"世界模型"，泛化更好。
- 数据规模：ESMC 在覆盖整个生命树的 28 亿条蛋白序列上训练；结构预测头用 PDB 训练，并以 Cryo-EM 数据和 AlphaFold2 预测结构做增强。
- 性能：BioHub 称 ESMFold2 在硬目标上达到 SOTA，整体超越 AlphaFold3，并在与 Chai-1、Boltz-1、AlphaFold3 的对比中表现占优。
- 抗体场景验证了无 MSA 的优势：仅凭 ESMC 表征，ESMFold2 预测抗体-抗原复合物真实结合姿态的成功率就高于 AlphaFold3；若再喂入与 AlphaFold 相同的进化信息（MSA），它在两个基准上都是最强预测器。
- 许可与状态：模型以宽松的 MIT 协议发布，商用/非商用均可；当前为预印本，尚未经同行评审。

## 新奇观点 / 启发

- **"苦涩教训"的具体落点**：Sutton 的论断（依赖算力的通用方法终将胜过人工设计的归纳偏置）在这里被精确映射——MSA 就是那个被淘汰的"人类巧思"，无监督预训练 + 推理时算力是那个"通用方法"。
- **推理时算力（inference-time compute）进入结构预测**：让模型对同一目标多次预测、再用自身置信度打分择优，ESMFold2 随算力增加持续变好——这把 LLM 领域的 test-time scaling 思路迁移到了蛋白质结构。
- **"世界模型"叙事**：Rives 把成果定位为蛋白质生物学的世界模型，而非单纯的结构预测器；配套的 ESM Atlas 含 11 亿预测结构 + 68 亿序列条目，相比 AlphaFold 数据库的 2 亿结构，新增约 8 亿，意在"展示蛋白质生物学的全貌，尤其是最未知的部分"。
- **战略背景**：呼应去年 Chan Zuckerberg 宣布"全面押注 AI 驱动生物学"、将科研团队统一并入 BioHub 的方向。

## 为什么值得关注

- 这是 AlphaFold 主导格局被开源、MSA-free 模型正面挑战的标志性事件，且以 MIT 协议开放，对药物/抗体研发的可及性影响巨大。
- 它为"scaling + 简单架构 + 多样化数据胜过精巧归纳偏置"提供了又一个跨领域实证，对所有做领域专用模型架构设计的人都是提醒。
- 推理时算力在科学预测任务上奏效，预示 test-time scaling 范式正从语言模型外溢到自然科学。

## 原文要点摘录（精炼）

- "ESM takes a different approach: learn the relationship between different proteins by unsupervised training on as much diversity as you can find, and then correlate that back to structures known from the PDB."（用无监督训练学蛋白间关系，再关联回已知结构。）
- "From ESMC representations alone, ESMFold2 is more successful at predicting the true binding pose of antibody-antigen complexes than AlphaFold 3."
- "Structure prediction models can benefit from a larger computational budget for searching the solution space... ESMFold2 consistently improves with more compute."
- "What this atlas does is it shows the totality of protein biology and especially the parts that are most unknown."（Rives 谈 ESM Atlas。）
- ESM Atlas：11 亿预测结构 + 68 亿序列条目；ESMC 训练数据 28 亿序列；MIT 许可；当前为未经同行评审的预印本。
