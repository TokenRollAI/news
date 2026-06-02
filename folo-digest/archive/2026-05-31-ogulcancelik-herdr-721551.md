# ogulcancelik/herdr

- 来源: GitHub All Languages Weekly Trending
- 链接: https://github.com/ogulcancelik/herdr
- 分类: new-tool
- 日期: 2026-05-31

## 一句话要点

herdr 是一个常驻终端、用单个 Rust 二进制实现的「AI agent 多路复用器」:用工作区/标签/分屏的方式同时管理多个编码 agent,并在侧边栏实时显示每个 agent 是「被阻塞 / 工作中 / 已完成」,让你一眼掌控满屏的 agent。

## 核心结论

- herdr 把「tmux 式的会话持久化、分屏」与「agent 状态感知」合并到一个工具里,定位介于 tmux 和 GUI agent 管理器之间,但两者都不取代——它既能持久化/可分离重连,又能感知 agent 状态,而且全程不离开终端。
- 与 GUI/Electron 管理器最大的区别:你看到的是 agent 自己真实的终端输出,而不是被某个壳「重新解释/包装」后的视图。无 GUI 窗口、无 Web 面板、无仅限 macOS 的原生封装,单个 Rust 二进制、零依赖,可运行在 Linux/macOS,甚至能跑在 tmux 内部。
- 状态感知零配置:通过读取前台进程名和终端输出的启发式规则自动检测,无需 hook;对暴露 hook 的 agent 则可经 socket API 集成获得更稳健的状态上报。
- 反向能力是亮点:agent 自己也能通过本地 Unix socket 操作 herdr——创建工作区、分屏、孵化辅助进程、读取输出、等待状态变化,即「agent 编排 herdr」(它特别标注这是 tmux 和 GUI 管理器都做不到/存疑的能力),并配有 SKILL.md 供 agent 复用。

## 新奇观点 / 启发

- 「agent multiplexer」这一品类正在从 tmux/GUI 的缝隙中长出来:作者明确指出 tmux 诞生于「agent 出现之前」,所以缺少 agent 感知;而 GUI 管理器虽有感知却逼你离开终端。herdr 的卖点是「持久化 + 感知二合一,且不挡路」。
- 四态颜色语义(🔴 阻塞 / 🟡 工作中 / 🔵 完成未看 / 🟢 完成已看),且工作区会「上卷」到其下最紧急的状态,使得在大量 agent 并行时仍可整列扫描——这是一种为「人监督多 agent」专门设计的信息密度方案。
- 「真实终端视图 vs. 被包装的视图」是一个有说服力的设计立场:在 agent 时代,信任与可调试性往往来自看到原始输出,而非二次渲染。
- 支持的 agent 列表本身就是一份 2026 年编码 agent生态快照:claude code、codex、droid、amp、opencode、grok cli、cursor agent、antigravity cli、kimi code cli、github copilot cli、qoder、kiro 等十余种,且对每种标注了 idle/working/blocked 的检测覆盖度。
- 实验性的 `herdr update --handoff` 尝试把正在运行的 pane(含 dev server 等前台进程)从旧 server 热迁移到新二进制,配合 `resume_agents_on_restore` 让 agent pane 在 server 重启后从其原生会话恢复——这是把「无缝升级」做到 agent 工作流里的细节。

## 为什么值得关注

- 它回应了一个真实且快速增长的痛点:当开发者同时跑多个编码 agent(各自长时间运行、会被卡住等待输入)时,缺乏一个轻量、可监督、可分离重连的统一控制面。herdr 用熟悉的 tmux 心智模型 + agent 状态语义来填补。
- 「agent 可经 socket API 反向编排多路复用器」预示了一种新的 orchestration 形态:不是人写脚本调度 agent,而是 agent 在一个共享终端基底上自行开窗、孵化子 agent、互相协作——值得关注其 socket API 和 SKILL.md 的演化。
- 单 Rust 二进制、零依赖、走标准 SSH、可在 tmux 内运行,落地门槛低,适合远程服务器上的 agent 工作箱场景(`herdr --remote`)。
- 对工具作者/集成方有参考价值:它给出了一套「无需 hook 的进程+输出启发式状态检测」与「有 hook 时的 socket 集成」双层方案,可作为同类 agent 管理工具的设计参照。

## 原文要点摘录(精炼,非全文照搬)

- 自我定位:「agent multiplexer that lives in your terminal」——workspaces、tabs、panes;鼠标原生(点击、拖拽、分屏);可 detach/reattach 且 agent 继续运行;无 GUI/Electron。
- 安装:`curl -fsSL https://herdr.dev/install.sh | sh`、`brew install herdr` 或下载 release 二进制;需 Linux 或 macOS。
- 核心概念:server/client 分离(detach 只关客户端,进程继续跑);named session 是独立 server 命名空间;workspace 是项目级容器,tab 分组 pane,pane 是真实终端进程而非重写视图。
- 对比表(herdr 全✓):持久会话、detach/reattach、panes/tabs/workspaces、agent 感知、常驻终端、真实终端视图、鼠标原生、轻量二进制、agent 可编排;tmux 缺感知/鼠标,GUI 管理器缺真实视图/轻量。
- 状态语义:🔴 blocked / 🟡 working / 🔵 done(未看)/ 🟢 idle(已看);工作区上卷到最紧急状态;基于前台进程与终端输出检测,零配置。
- 其他特性:18 个内置主题(catppuccin、tokyo night、gruvbox 等)、声音/toast 通知(支持 tab 感知抑制)、会话持久化与可选屏幕历史恢复、tmux 风格的 prefix(`ctrl+b`)键位、配置文件 `~/.config/herdr/config.toml`。
- 集成:内置 pi、omp、claude code、codex、opencode、hermes、qoder 等可经 socket API 上报语义状态,如 `herdr integration install claude`。
