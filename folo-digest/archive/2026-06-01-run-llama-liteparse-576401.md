# run-llama/liteparse

- 来源: GitHub All Languages Weekly Trending
- 链接: https://github.com/run-llama/liteparse
- 分类: new-tool
- 日期: 2026-06-01

## 一句话要点

LlamaIndex 团队开源的轻量级文档解析器 liteparse（V2 重写），用 Rust 内核 + PDFium 在本地做"快而轻"的带坐标空间文本解析，并以 CLI / Node / Python / Rust / WASM 多语言绑定全平台交付。

## 核心结论

- liteparse 是一个**纯本地、无 LLM、无云依赖**的开源 PDF/文档解析工具，定位明确：只做"快而轻"的高质量空间文本解析（带 bounding box 坐标）。
- 架构是 **Rust 核心 + 多语言绑定**：文本抽取用 PDFium C 库，OCR 默认捆绑 Tesseract（零配置），可选接入 HTTP OCR 服务器；多格式（DOCX/XLSX/PPTX/图片）通过 LibreOffice / ImageMagick 转换为 PDF 再处理。
- 处理流水线为：格式转换 → 文本抽取 → 选择性 OCR → OCR 与原生文本合并 → 网格投影（Grid Projection，重建空间布局），输出结构化 JSON（文本+坐标）、保留布局的纯文本，以及用于 LLM agent 的页面截图（PNG）。
- 它和官方付费的 **LlamaParse 云服务形成明确分层**：复杂文档（密集表格、多栏排版、图表、手写、扫描件）官方建议改用 LlamaParse，liteparse 负责本地、简单、快速的场景——这是一个清晰的"开源引流 + 云端变现"产品策略。

## 新奇观点 / 启发

- **"快而轻"作为差异化卖点**：在 RAG/文档解析工具普遍堆 LLM、堆精度的当下，liteparse 反向强调本地、零依赖、低开销，瞄准 air-gapped / 离线 / 成本敏感场景（支持 TESSDATA_PREFIX 离线 OCR）。
- **一套 Rust 核心，五种交付形态**：通过 napi-rs（Node）、PyO3（Python）、wasm-bindgen（浏览器）统一绑定，CLI（名为 `lit`）在 npm/pip/cargo 安装下完全一致——这是"Rust 写一次，到处分发"工程范式的典型样本。
- **可作为 Agent Skill 直接挂载**：`npx skills add run-llama/llamaparse-agent-skills --skill liteparse`，把解析能力作为 agent 技能下发，反映文档解析正快速被纳入 agent 工具链。
- **OCR 可插拔 + 开放 API 规范**：定义了简单的 LiteParse OCR API（POST /ocr，返回 text/bbox/confidence），可接 EasyOCR、PaddleOCR 或自建服务，把 OCR 引擎与解析框架解耦。
- **截图作为一等公民**：专门提供 `lit screenshot`，理由是"文本之外的视觉信息需要喂给 LLM agent"，体现了"文本+视觉多模态喂给模型"的解析新思路。

## 为什么值得关注

- 文档解析是 RAG / agent 流水线的关键前置环节，一个本地可跑、多语言、Apache-2.0 许可的高质量解析器降低了构建私有 / 离线知识库的门槛。
- 对工程师而言它是"在 LlamaParse 付费前的免费本地档位"，可用于原型、低敏感度文档、成本受限或合规要求数据不出本地的场景。
- 多语言绑定 + WASM 浏览器端运行，意味着可以在前端、Serverless、边缘等多种环境内联解析 PDF，扩展了可落地的部署形态。
- 作为 LlamaIndex 生态的 trending 项目，反映了"开源轻量本地版 + 云端重型版"的双轨产品打法，值得关注其后续与 agent skill 生态的整合。

## 原文要点摘录（精炼）

- 定位：standalone OSS PDF parsing tool，focused exclusively on **fast and light** parsing；high-quality spatial text parsing with bounding boxes，无专有 LLM 特性、无云依赖，全本地运行。
- 能力清单：PDFium 空间文本解析；灵活 OCR（内置 Tesseract / HTTP 服务器 / 标准 API）；页面截图生成；JSON 与 Text 双输出；精确 bounding box；可从 Rust / Node.js / Python / 浏览器(WASM) 使用；支持 Linux、macOS（Intel/ARM）、Windows。
- 安装：`npm i @llamaindex/liteparse`、`pip install liteparse`、`cargo install liteparse`、WASM 包 `@llamaindex/liteparse-wasm`；CLI 名 `lit`，各安装方式一致。
- 常用命令：`lit parse document.pdf`（默认开 OCR）、`--format json -o out.json`、`--target-pages "1-5,10,15-20"`、`--no-ocr`、`curl -sL <url> | lit parse -`（远程 PDF）；`lit batch-parse ./in ./out`（批量）；`lit screenshot document.pdf --dpi 300 -o ./screenshots`。
- OCR：Tesseract 开箱即用，`--ocr-language` 指定语言；离线环境设 `TESSDATA_PREFIX` 或 `--tessdata-path`；HTTP OCR 服务器需实现 `POST /ocr`，返回 `{ results: [{ text, bbox: [x1,y1,x2,y2], confidence }] }`。
- 与云服务关系：复杂文档（密集表格、多栏、图表、手写、扫描件）官方推荐改用云端 LlamaParse；本版为 LiteParse V2，V1 旧代码另有分支保留。
