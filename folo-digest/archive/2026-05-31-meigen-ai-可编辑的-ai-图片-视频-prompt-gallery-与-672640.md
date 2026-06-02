# Meigen AI：可编辑的 AI 图片/视频 Prompt Gallery 与生成器

- 来源：ruanyf/weekly Issues
- 链接：https://github.com/ruanyf/weekly/issues/10144
- 分类：new-tool
- 日期：2026-05-31

## 一句话要点

Meigen AI 把 AI 图片/视频的 Prompt Gallery 从「只能复制的提示词列表」升级为「可编辑、可直接生成的创作工作流」。

## 核心结论

Meigen AI（https://meigenai.app/）是一个面向图片/视频创作的 AI 工具，核心差异化在于它不把 prompt 当成一段静态文本，而是当成结构化的可编辑模板。用户在 Gallery 里看到喜欢的风格后，可以直接打开该 prompt，按字段（主体 subject、风格 style、构图 composition、颜色 color、产品 product 等）逐项修改，然后在同一平台内直接生成自己的版本，省去了「复制 prompt → 切换到另一个工具 → 反复调试」的断点流程。

## 新奇观点 / 启发

- 把 prompt 视为「带字段的结构化模板」而非「整段文本」，这是从提示词分享网站走向创作工具的关键产品化思路：可编辑性 + 就地生成闭环，才是用户真正缺的那一环。
- 配套的「Image to Prompt」反向能力：从一张参考图反推出可编辑的 prompt 结构，把视觉资产转化为可复用、可二次创作的模板，形成「图 ↔ prompt」双向流通。
- 「参考图生成（Reference Image Generator）」让风格/构图/主体的控制不再只靠文字描述，而是用参考图 + 文字双通道约束，更贴近真实创作中的「照着这个感觉来」。
- 视频方向上把图片 prompt 的结构思路延伸到视频：在静态 prompt 基础上叠加镜头运动、场景描述、输出格式等维度（接入 Gemini Omni Video / Prompt to Video），说明结构化 prompt 范式可以横向迁移到视频生成。

## 为什么值得关注

AI 生图/生视频的体验瓶颈已经从「模型能不能画」转移到「普通用户能不能稳定复现并微调某种风格」。Meigen AI 代表了一类正在兴起的产品形态：把社区里漂亮但难复用的 prompt，做成结构化、可编辑、可就地生成的工作流，降低非专业用户的复现门槛。对设计师、独立开发者、电商卖家、内容创作者来说，这意味着可以把别人的视觉风格快速「迁移复用」到自己的产品页、广告图、品牌素材上。对做 AIGC 工具或 prompt 社区的人，它也提供了一个值得借鉴的产品化方向。

## 原文要点摘录（精炼）

- 痛点：很多 AI prompt 网站只给一段文字，用户复制后还要去别的工具自行调试，体验割裂。
- 主要功能：
  1. AI Prompt Gallery：浏览海报、产品广告、人物写真、室内设计、社媒图等不同风格的提示词找灵感。
  2. 可编辑 Prompt：把 prompt 当模板，修改 subject / style / composition / color / product 等字段后再生成。
  3. Reference Image Generator：上传参考图，用其控制风格、构图或主体方向，结合文字 prompt 生成。
  4. Image to Prompt：从图片反推出可编辑的 prompt 结构，便于复用。
  5. 视频模型入口：接入 Gemini Omni Video / Prompt to Video，把图片 prompt 扩展为含镜头运动、场景描述、输出格式的视频 prompt。
- 目标用户：设计师、独立开发者、电商卖家、内容创作者。
- 项目特点：不止 prompt 文本库，而是可编辑、可生成的 prompt workflow；覆盖图片生成、参考图生成、图转 prompt、视频 prompt。
- 现状：仍在持续迭代，作者希望获得反馈，尤其是 prompt 编辑流程、参考图生成流程和视频 prompt 工作流是否足够清晰。
