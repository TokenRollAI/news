# Mina - Meeting Assistant

- 来源: Product Hunt 热门
- 链接: https://www.producthunt.com/r/BPRGIOPD7QOOVH (跳转至 https://getmina.ai/)
- 分类: new-tool (score 3)
- 日期: 2026-06-02

## 一句话要点

Mina 把会议助手从"会后记笔记"升级为"会中干活"——AI 作为有职责、有 KPI 的"团队成员"在通话中实时发言、调用工具并直接执行任务。

## 核心结论

Mina 是一款会议 AI 助手，核心卖点是在通话进行中实时参与而非事后整理。它能以参会者身份加入 Google Meet / Zoom / Microsoft Teams，边听边在后台执行动作：实时回答问题、从 CRM 拉取上下文、起草提案与跟进、生成工单、更新管道记录等。官方把每个 agent 定位为"有岗位描述、有成功指标、在团队里有一席之地"的队友，而非聊天机器人或工具箱。

## 新奇观点 / 启发

- **两种工作模式**：Reactive(被动)——只在被点名时执行，如"帮我约个会""帮我查下这个信息"；Proactive(主动)——主动寻找可以代办的任务，无需用户开口。这种主动/被动开关是把"AI 旁观者"变成"AI 同事"的关键设计。
- **会议范式转变**：官方强调"会议不再是文档化练习，而成为真正产出工作的地方"——把价值锚点从 transcript/summary 转移到 in-call action。
- **务实的延迟处理**：团队坦承语音场景要给出有智能的回应必须用推理模型，因此有明显延迟。应对方式是会前尽量预加载上下文、把 Mina 主要用于"插入/触发动作"而非现场长推理，让响应显得更即时。这是对当前语音 Agent 工程现实的诚实承认。
- **可控的发言权与安全边界**：用户决定 Mina 何时开口；Mina 不会在无明确指令时删除邮件或会议；与连接工具用 OAuth 鉴权；声称 SOC 2 Type 2 审计进行中(约一个月内合规)。

## 为什么值得关注

会议 AI 赛道(Otter / Fireflies / Spinach 等)目前多停留在录音、转写、摘要。Mina 试图跨过"记录"这条护城河，直接做"会中执行"，并接入 200+ 工具(Slack、HubSpot、Salesforce、Jira、Notion、Linear、GitHub 等)覆盖销售、招聘、工程站会等完整工作流(会前/会中/会后)。如果实时执行的可靠性与延迟可接受，这代表会议工具从"信息记录层"向"工作执行层"的实质升级，对销售/HR/工程团队的协作方式有潜在改变。需关注点：语音推理延迟、主动模式下的误操作风险、企业安全合规落地进度。

## 原文要点摘录(精炼)

- 形态：以参会者身份加入 Meet/Zoom/Teams，监听对话并后台执行动作；可在通话中发言、使用 skills、生成产出。
- 销售场景：实时答产品问题、从 CRM 拉账户上下文、起草提案与跟进、通话结束即更新 pipeline。
- 工程站会：逐个提问工程师、捕捉 blocker、写 Jira 工单、发 Slack 摘要、提前暴露风险。
- 招聘：第一通电话跑流程、面试前 brief、实时跟踪评分表覆盖、结构化复盘、把有证据支撑的 scorecard 写入 ATS 待审批。
- 集成：200+ 工具(Slack/HubSpot/Salesforce/Jira/Notion/Meet/Zoom/Teams/Linear/GitHub 等)。
- 上市：Mina 1.0 在 Product Hunt 发布，此前已与创始人/运营者/团队内测数月，PH 社区用户可获额外免费额度。
- 注意：市面上有多个同名 "Mina AI"(如金融虚拟助手、Mouseflow 的会话回放洞察工具)，本条特指 getmina.ai 的会议助手。

> 说明：Folo 全文为空，getmina.ai 直接抓取返回 400，本笔记基于 Product Hunt 与官网摘要的 Web 搜索结果整理(readStatus: web)。
