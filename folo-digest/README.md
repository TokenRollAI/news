# Folo 自动整理

把 Folo 未读内容自动整理成每日 Markdown 日报。重点关注:**AI 新进展/新模型** 与 **有想法的新工具/新产品**,其次是重要资讯和深刻见解。

## 目录
- `daily/YYYY-MM-DD.md` — 每天的日报。每次整理追加一个「整理批次」小节;每天 9 点生成「今日总览」置顶。
- `archive/YYYY-MM-DD-<slug>.md` — 入选条目的精读笔记(结论 / 新观点 / 为什么值得关注 / 原文要点)。
- `weekly/` — 周/月 review 用。
- `state/` — `processed.json` 及采集中间文件 `raw-view-*.json`。
- `logs/` — 运行日志。

## 工作流 `.claude/workflows/folo-digest.js`
5 阶段并发流水线:采集(按 view 并发)→ 快筛分类(分片并发)→ 精读(每篇一个 agent,取全文/WebFetch)→ 汇总写日报 → 标记已读。

三种模式(`args.mode`):
- `baseline` — 首次,全量快筛 + 精读入选 + 按 view 批量标记已读(清积压)。
- `incremental` — 每 2 小时,处理新增未读,逐条标记已读。
- `daily` — 每天 9 点,汇总当天产出生成「今日总览」。

## 手动运行
在 Claude Code 会话里:
> 运行 folo-digest 工作流,mode=incremental,今天是 2026-05-30,批次 16:00

或直接让助手调用 `Workflow({name:'folo-digest', args:{mode, today, stamp}})`。

## 定时(内置 cron,已配置)
- 每 2 小时增量整理。
- 每天 9 点生成今日总览。
> ⚠️ 内置 cron 需 Claude Code 会话开着,且循环任务约 7 天过期需重建。长期可靠运行的系统级 launchd 方案待后续接入。

## 关键参数(可调,见脚本顶部)
- `perViewCap` 每个 view 采集上限;`chunkSize` 快筛分片大小;`deepReadCap` 单次精读上限。
- 价值取向与三类标准写在「快筛」agent 提示词中,可按反馈微调。
