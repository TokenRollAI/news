# Open Caffeine - 保持 Mac 处于唤醒状态

- 来源: Product Hunt 热门
- 链接: https://www.producthunt.com/r/33DIGF6JTFR3M3
- 分类: new-tool
- 日期: 2026-06-02

## 一句话要点

一款原生 macOS 菜单栏小工具,可让 Mac 在选定时长内保持唤醒不休眠;采用最新 Liquid Glass UI,开源 MIT,且整个项目是由 AI(superpowers spec/plan)驱动构建的范例。

## 核心结论

Open Caffeine 是经典 "caffeine 类" 工具(防止 Mac 自动休眠)的现代化重写版。它定位为个人用途的 macOS 菜单栏程序,核心能力是通过系统的 SleepAssertion(防休眠断言)在用户指定时长内阻止 Mac 进入睡眠。技术栈非常"新":仅支持 Apple Silicon、macOS 26 (Tahoe) 及以上,使用 Apple 全新的 Liquid Glass 原生界面。它不做代码签名,只提供本地构建(local builds only),完全开源(MIT)。

## 新奇观点 / 启发

- **"AI 全流程驱动"的开源项目样本**:仓库中专门保留了 `docs/superpowers/` 目录,放着驱动整个构建的 spec 与 plan(如 `2026-05-28-open-caffeine-design.md`)。这是一个把 AI 编码工作流(规格先行 → 计划 → 实现)固化到代码仓库里的真实案例,对想观察 "spec-driven / agent 驱动开发" 落地形态的人很有参考价值。
- **工程实践相当规范**,不像一般小工具:用 XcodeGen 管理工程(`project.yml` 为单一事实来源,`.xcodeproj` 不入库而是重新生成);用 SwiftLint 并设 file_length 500 行硬上限;有完整 XCTest 测试套件 + Mocks;用 Sparkle 做自动更新,且更新包做 EdDSA 签名(私钥在登录钥匙串,公钥写在 Info.plist 的 SUPublicEDKey)。
- **清晰的服务化分层**:Services 层把能力拆成 SleepAssertion、CaffeineSession、HotKeyService、BatteryMonitor、LoginItemManager、ScreenSaverLauncher 等独立服务——说明它不止"防休眠",还覆盖了快捷键、电量监控、开机自启、屏保启动等周边场景。
- **拥抱最前沿系统特性**:第一时间用上 macOS Tahoe 的 Liquid Glass UI,且只支持 Apple Silicon,是一个"轻装上阵、不背历史包袱"的设计取舍。

## 为什么值得关注

对普通 Mac 用户,它解决一个高频刚需:看视频、跑长任务、做演示时不想让屏幕/系统休眠。相比老牌 Caffeine/Amphetamine,它的卖点是原生新 UI + 开源免费。

对开发者/AI 编程关注者,它的价值更大:这是一个体量小、可完整通读、且把 AI 规格驱动开发过程(superpowers spec + plan)一并开源的真实工程样本,适合作为"如何让 agent 产出结构规范、可维护、带测试与自动更新的桌面 App"的学习参照。不过需注意:无代码签名、仅本地构建、硬件/系统门槛高(Apple Silicon + macOS 26+),普通用户上手有一定成本。

## 原文要点摘录(精炼)

- 定位:个人用 macOS 菜单栏工具,在选定时长内保持 Mac 唤醒。
- 要求:Apple Silicon、macOS 26 (Tahoe)+;原生 Liquid Glass UI;无代码签名,仅本地构建。
- 构建:`brew install xcodegen swiftlint` → `xcodegen generate` → `xcodebuild ... build`。
- 自动更新:基于 Sparkle,appcast.xml 经 raw.githubusercontent.com 托管,更新包 EdDSA 签名;偏好设置有 Updates 标签(Check Now + 自动检查)。
- 项目结构:App / MenuBar / Services / Settings / Models / Resources + 测试套件;`docs/superpowers/` 存放驱动构建的 spec 与 plan。
- 许可:MIT © Open Caffeine contributors。
