# Openrsync：OpenBSD 团队实现的 rsync

- 来源：Hacker News 中文内容 - Telegram Channel
- 链接：https://t.me/hackernews100cn/20290
- 分类：new-tool（score 3）
- 日期：2026-05-31

## 一句话要点

openrsync 是 OpenBSD 以宽松的 BSD/ISC 许可证、净室方式重写的 rsync，兼容标准 rsync 协议，并深度集成 pledge/unveil 安全机制，已并入 OpenBSD 基础系统。

## 核心结论

- openrsync 由 Kristaps Dzonsons 主导开发，是基于 Tridgell 与 Mackerras 论文《The rsync Algorithm》的**净室（clean-room）实现**，并非对原 rsync 代码的移植或衍生。
- 项目最核心的动机是**许可证**：原版 rsync 采用 GPL，而 OpenBSD 坚持 ISC/BSD 这类宽松许可证策略，认为 GPL、Apache 过于限制；openrsync 因此以 ISC 许可证重写，以维持「相对无负担的 Unix 源码分发」精神。
- 它与现代 rsync **协议兼容**（兼容 protocol 27，测试基于 rsync 3.1.3），但只实现了原版命令行参数的一个**子集**，是一个精简、聚焦的实现。
- 2019 年初被导入 OpenBSD base，自 OpenBSD 6.5 起随系统提供，可与传统 rsync 共存、互不冲突。

## 新奇观点 / 启发

- **重写动机是「许可证洁癖」而非性能或功能**：这体现了 OpenBSD 一以贯之的工程哲学——宁可重造轮子，也要保证整个基础系统许可证统一、干净（类似 OpenSSH、LibreSSL 的逻辑）。
- **安全是一等公民**：移植中最关键的工作不是算法，而是匹配 OpenBSD 的 `pledge(2)`（限制进程能力）与 `unveil(2)`（限制文件系统可见性）。理由很直白——rsync 要从公网接收任意数据，没有这两层沙箱就等于「系统接受来自公网的任意数据」。
- **诞生于 rpki-client 项目**：openrsync 是作为 RPKI 验证器 rpki-client(1) 的一部分被开发的（RPKI 同步依赖 rsync），并由 NetNod、IIS.SE、SUNET、6connect 等机构资助——一个安全基础设施需求催生了一个通用工具。
- **GitHub 仓库只是可移植层**：主仓库本质是「OpenBSD 版本 + 跨平台胶水代码」，通过 oconfigure 支持 Linux（glibc/musl）、FreeBSD、NetBSD、macOS、OmniOS，架构覆盖 x86_64、aarch64、s390x，但官方只为 OpenBSD 背书。

## 为什么值得关注

- 对关心**供应链与许可证合规**的团队，openrsync 提供了一个 BSD 许可证、可审计、代码量更小的 rsync 替代，适合嵌入对 GPL 敏感的产品或基础设施。
- 它是「**用安全沙箱重新实现经典 Unix 工具**」的又一范例，pledge/unveil 的应用方式对其他系统软件的加固有参考价值。
- 作为 HN 高分项目，反映出社区对「干净、最小、安全」实现的持续兴趣；对运维者而言，多一个互操作选项，且可与原版并存逐步迁移。

## 原文要点摘录（精炼）

- 净室实现，基于 rsync 算法论文；ISC/BSD 许可证。
- 兼容 rsync protocol 27（samba.org 实现），仅支持参数子集。
- 算法保持 rsync 模型：sender 管源文件、receiver 管目标；文件列表由 sender 生成（flist.c），双方各自按文件名字典序排序，允许乱序收发，并保持目录先于其内文件的顺序。
- 源或目标其一可远程，但不能两端都远程。
- 安全核心在于 pledge(2)/unveil(2)；缺之则系统会盲目接受公网任意数据。
- 2019 年初并入 OpenBSD base，6.5 起可用；可与传统 rsync 共存。
- 补丁提交至 tech@openbsd.org；GitHub 仓库为可移植性胶水层。

> 注：Folo 原条目正文为 Telegram embed，无可提取正文；本笔记依据原项目官方/社区资料（OpenBSD openrsync 页面、man 手册、GitHub README、HN 讨论）整理。
