# run-llama/liteparse:快速开源文档解析器

- 来源:Trending repositories on GitHub
- 链接:https://github.com/run-llama/liteparse
- 分类:new-tool
- 日期:2026-05-30

## 一句话要点

LlamaIndex 出品、用 Rust 写的本地化开源文档解析器 LiteParse,专注"快、轻、空间感知"的 PDF 文本提取,完全本地运行、无 LLM 依赖,并提供 Rust / Node / Python / 浏览器(WASM)四套绑定。

## 核心结论

- LiteParse 是一个独立的开源 PDF 解析工具(已是 V2,V1 代码归档),定位明确:只做"快而轻"的解析,提供带边界框(bounding boxes)的高质量空间文本提取,不含专有 LLM 功能、不依赖云端,一切在本地机器运行。
- 它是 LlamaIndex 商业产品 LlamaParse 的开源补集:LiteParse 处理常规文档;对于密集表格、多栏排版、图表、手写、扫描件等复杂文档,官方明确建议改用云端的 LlamaParse。这是一种典型的"开源引流 + 云端变现"分层策略。
- 架构是 Rust 核心 + 多语言绑定:核心管线为 格式转换(LibreOffice/ImageMagick)→ 文本提取(PDFium)→ 选择性 OCR(Tesseract/HTTP/自定义)→ OCR 合并 → 网格投影(空间布局重建),输出 JSON(文本+边界框)、纯文本(保留版式)、页面截图三种形式。

## 新奇观点 / 启发

- "选择性 OCR + 合并"管线:原生可提取文本走 PDFium,需要时才对图像区域跑 OCR,再把原生文本与 OCR 结果合并(EXTRACT 同时流向 OCR 和 MERGE),避免对整页无差别 OCR,兼顾速度与覆盖率。
- 可插拔 OCR 是一大设计亮点:内置 Tesseract(零配置、随库打包),同时定义了一套简单的 HTTP OCR API 规范(POST /ocr,返回 {text, bbox, confidence}),可挂接 EasyOCR、PaddleOCR 或任意自建 OCR 服务——把"要不要更准/更快"的取舍权交给使用者。
- "为 LLM Agent 而生"的细节:专门提供页面截图生成(screenshot 命令),理由是"文本之外的视觉信息需要靠截图让 LLM 看到";并把自身打包成 agent skill(`npx skills add run-llama/llamaparse-agent-skills --skill liteparse`),直接面向编码/文档智能体场景。
- 工程一致性:同一套 `lit` CLI 在 npm / pip / cargo 安装下完全一致;支持离线/隔离网络环境(TESSDATA_PREFIX 指向预下载的 traineddata)、加密文档密码、目标页范围、批量目录解析、远程 PDF 通过管道解析(`curl ... | lit parse -`)。
- WASM 绑定意味着可在浏览器端本地解析 PDF,无需把文档上传到服务器,这对隐私敏感场景有实际价值。

## 为什么值得关注

- 文档解析是 RAG / Agent 流水线的"入口质量"环节,长期被云端付费 API 和重型 Python 方案主导。LiteParse 用 Rust 提供本地、快速、Apache-2.0 许可、多语言可调用的方案,降低了"干净结构化文本进入模型前"这一步的成本与隐私风险。
- 已 7.5k stars 且支持 Linux/macOS(Intel+ARM)/Windows、四语言绑定,工程成熟度较高,适合作为自建文档管线的解析层直接采用。
- 它清晰示范了 LlamaIndex 的产品分层:用开源 LiteParse 覆盖常规需求并获取开发者心智,把复杂文档导向付费 LlamaParse——对评估"该自建还是该买"很有参考价值。

## 原文要点摘录(精炼)

- 定位:standalone OSS PDF parsing tool,focused exclusively on fast and light parsing;everything runs locally,无 LLM/云依赖。
- 能力清单:PDFium 空间文本解析;灵活 OCR(内置 Tesseract / HTTP 服务器 / 自定义,统一 API);页面截图生成;输出 JSON 与 Text;精确边界框;多语言(Rust/Node/Python/浏览器 WASM);多平台。
- 输入格式:PDF 直解;Office 文档(Word/PPT/表格,经 LibreOffice 转 PDF)、图片(经 ImageMagick 转 PDF)。
- CLI:`lit parse`、`lit batch-parse`、`lit screenshot`,支持 --format json|text、--no-ocr、--target-pages、--dpi、--password、--num-workers 等。
- 安装:`npm i @llamaindex/liteparse` / `pip install liteparse` / `cargo install liteparse`;WASM 包 `@llamaindex/liteparse-wasm`。
- 仓库结构:Rust workspace,crates/(liteparse 核心+CLI、napi/python/wasm 绑定、pdfium 与 pdfium-sys),packages/(node/python/wasm 发行包);附带较完整的 AGENTS.md / CLAUDE.md 辅助 AI 开发。
- 致谢与依赖:PDFium、Tesseract(tesseract-rs)、EasyOCR、PaddleOCR、napi-rs、PyO3、wasm-bindgen。许可证 Apache 2.0。
