# NVIDIA Dynamo Snapshot：在 Kubernetes 上实现推理工作负载的快速启动

- 来源: BestBlogs.dev - Artificial Intelligence - Score >= 90
- 链接: https://www.bestblogs.dev/
- 原文: https://developer.nvidia.com/blog/nvidia-dynamo-snapshot-fast-startup-for-inference-workloads-on-kubernetes/
- 分类: ai-progress (score 3)
- 日期: 2026-05-30

## 一句话要点

NVIDIA Dynamo Snapshot 用 cuda-checkpoint 序列化 GPU 状态、CRIU 序列化 CPU 进程状态，把 Kubernetes 上动辄数分钟的推理冷启动压到秒级（单卡 Qwen3-0.6B < 5 秒，GPT-OSS-120B 配 NVMe 加速达 21 倍）。

## 核心结论

- 冷启动是 K8s 上 AI 推理弹性伸缩的核心瓶颈：扩容时 GPU 已分配却空转数分钟，既不产 token，又有违反 SLA 的风险。
- Dynamo Snapshot 的本质是「检查点 / 恢复」（checkpoint/restore）：把一个已经预热、加载好权重、建好 CUDA 上下文的推理 worker 整体冻结成快照，需要时直接「解冻」恢复执行，跳过冷启动里的初始化、权重加载、编译等耗时步骤。
- 它把一个进程的可检查点状态拆成两类，分别用两套工具处理：
  - 设备侧（GPU）：CUDA 上下文、流、显存、虚拟地址映射等，主机不可见，用 CUDA 驱动的检查点能力（即 cuda-checkpoint 命令行工具）把设备状态 dump 到持有该 CUDA 上下文进程的 CPU 内存中。
  - 主机侧（CPU）：CPU 内存、线程、文件描述符、命名空间等，用开源 CRIU（Checkpoint/Restore in Userspace）遍历 Linux 内核的记账信息，把整个进程树状态序列化到磁盘。
- 当前为预览版（Dynamo v1.0.0 Preview），已支持 vLLM 与 SGLang 的单 GPU 工作负载。

## 新奇观点 / 启发

- CRIU 是「冻结—解冻」机制：恢复后进程从被检查点的那条指令精确续跑，对发生过快照/恢复毫不知情。因此任何「检查点前的静默（quiesce）」与「恢复后的外部状态重建」都必须由编排器或工作负载专属 hook 在外部处理——这把「业务一致性」职责清晰地推给了上层。
- 在容器级别做检查点：因为 CRIU 快照引用容器可写文件系统层，所以进程树状态与文件系统要一起走。方案以特权 DaemonSet（snapshot-agent，Helm 安装）在每个节点上为 runc 容器做检查点/恢复，且无需改 runc 本身。
- 关键性能优化绕开了 CRIU 上游的单线程瓶颈：
  - 并行 memfd 恢复：共享内存缓冲用线程池并发恢复，吃满 CPU 与存储带宽。
  - Linux 原生 AIO：私有内存读取并行化，消除上游 CRIU 单线程瓶颈。
  - GPU Memory Service (GMS)：把大模型权重从核心检查点中解耦，通过 GPUDirect Storage 等快速通道异步恢复权重。
  - KV cache unmap：大幅缩小检查点体积。
- 诚实地点出根本瓶颈：端到端恢复时间仍被「权重从 PVC → 主机内存 → GPU」的串行搬运主导，因为 cuda-checkpoint 必须等 CRIU 在主机内存里物化权重后才能恢复显存——这是一个本质串行的链路。
- 底层能力来自 CUDA 驱动 570+ 引入的进程级 CUDA checkpoint/restore，是整条技术路线得以成立的前提。

## 为什么值得关注

- 直击 GPU 弹性伸缩的经济性痛点：冷启动从分钟级降到秒级，意味着可以更激进地缩容（scale-to-zero）、按需扩容，显著降低 GPU 空转成本并改善 SLA。
- 生态正在汇聚到同一技术路线：Modal 用 CUDA checkpoint API 在 vLLM 上展示了 10 倍冷启动提升，InferX 也做了类似能力，vLLM 已有原生集成的 RFC，AI Dynamo 的 chrek 提供开源 CRIU + CUDA checkpoint 编排器。NVIDIA 此举有把这套能力标准化、产品化的意味。
- 路线图明确：未来计划支持多 GPU / 多节点、TensorRT-LLM 集成、可插拔的 GPU 内存后端。
- 提醒：部分 CRIU 优化尚未随 Dynamo Snapshot 发布，需等合入 CRIU 上游后才可用——落地时要核对版本与实际可用特性。

## 原文要点摘录（精炼）

- 问题：K8s 上推理冷启动可达数分钟，GPU 分配后空转，威胁 SLA；需求波动要求推理副本实时弹性伸缩。
- 架构：cuda-checkpoint（GPU 状态序列化）+ CRIU（CPU 进程树序列化）；在容器级检查点，由特权 DaemonSet snapshot-agent 在节点上为 runc 容器执行，无需改 runc。
- 流程：检查点时，agent 等工作负载就绪探针通过后，从主机侧调用 cuda-checkpoint 与 CRIU，再把产物写入共享存储；一致性靠外部编排/hook 保证。
- 性能：单卡 Qwen3-0.6B 冷启动 < 5 秒；GPT-OSS-120B 配合 NVMe SSD 达 21 倍加速。
- 瓶颈：权重搬运（PVC→主机内存→GPU）串行，是主要残留延迟来源。
- 状态：Dynamo v1.0.0 预览版，支持 vLLM、SGLang 单 GPU；依赖 CUDA 570+ 的进程级 checkpoint/restore。
