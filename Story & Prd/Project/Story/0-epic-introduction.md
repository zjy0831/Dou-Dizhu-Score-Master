# Epic: Project 服务实例与规则引擎 (Service Instance & Rule Engine)

## 1. 业务背景 (Background)

在 ButterAI 中，**Project** 不仅仅是一个用于分组的标签，它是**服务落地的实体容器**。它将 **Legal Entity**（雇主主体）、**Location**（业务开展地）和 **Service Type**（EOR/GPO/Contractor/Visa）三者锁定，并定义了该容器内所有员工必须遵循的**业务规则**（如发薪日、合规要求）。

本 Epic 旨在构建一个高度灵活且合规的**“规则引擎容器”**，解决以下核心痛点：

- **配置效率低**：传统模式下开通一个新项目需要手动配置上百个参数，耗时且易错。
- **规则割裂**：发薪规则、合规政策分散在不同文档中，未数字化，导致系统无法主动预警。
- **运营黑盒**：缺乏跨项目的统一运营视角，难以快速识别“异常”项目。

## 2. 核心价值 (Core Value)

本 Epic 通过以下核心能力，实现从“人工配置”到“模板驱动”的转型：

1.  **模板治理 (Template Governance)**：通过标准化模板（Template）实现“一次定义，无限复用”，降低 90% 的初始化成本。
2.  **规则引擎 (Rule Engine)**：内置 Payroll 周期计算、服务范围过滤与风险预警规则，实现业务的“自动驾驶”。
3.  **全景运营 (360 Insight)**：提供项目维度的全景资源视图（人、财、事、物）与健康度监控，消除运营盲区。
4.  **生命周期管控 (Lifecycle Governance)**：通过严格的状态机与审计日志，确保业务流转的合规性与可追溯性。

## 3. 功能场景概览 (Feature Scenarios)

本 Epic 拆分为以下 5 个独立的文档，覆盖项目管理的全流程：

| 文档链接                                               | 场景名称                   | 核心能力描述                                                                        |
| :----------------------------------------------------- | :------------------------- | :---------------------------------------------------------------------------------- |
| **[1. 模板治理与启动](./1-template-initiation.md)**    | **Template & Initiation**  | 定义标准化服务模板，并通过向导快速实例化项目，实现极速开通。                        |
| **[2. 运营规则设置](./2-operational-setup.md)**        | **Operational Setup**      | 配置发薪周期日历、服务范围策略及业务提醒规则，构建自动化规则引擎。                  |
| **[3. 干系人与资源管理](./3-stakeholder-resource.md)** | **Stakeholder & Resource** | 管理项目内外的业务角色 (Biz-Roles) 及全量业务资源（人、单据、合同），打破信息孤岛。 |
| **[4. 运营执行与监控](./4-execution-monitoring.md)**   | **Execution & Monitoring** | 聚合待办任务、监控阻断性风险、分析财务差异与运营绩效，提升交付质量。                |
| **[5. 生命周期与审计](./5-lifecycle-audit.md)**        | **Lifecycle & Audit**      | 管控项目全生命周期状态流转，并提供配置变更的审计日志与快照，确保合规可追溯。        |

## 4. 核心角色与职责 (Roles & Responsibilities)

本 Epic 涉及以下核心角色及其关键职责（基于 [Role Feature List](./role-feature.md)）：

| 角色 (Role)                           | 核心职责 (Key Responsibilities)                                                                                                  | 对应功能模块                                                      |
| :------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------- |
| **Project Manager**                   | **模板治理**：定义服务模板与跨实例连接策略，实现标准化管理。                                                                     | Template & Initiation                                             |
| **Project Manager / SD / OC**         | **运营闭环**：负责项目从启动配置（日历/服务范围）、资源管理（干系人/合规导出）到执行监控（待办/财务差异/生命周期）的全流程运营。 | Operational Setup, Stakeholder & Resource, Execution & Monitoring |
| **PM Leader / SD Leader / OC Leader** | **运营洞察**：监控项目健康度与运营指标，把控整体交付质量。                                                                       | Execution & Monitoring                                            |
| **HR (Client)**                       | **协同与查询**：查看作业日历、服务范围与项目资源，确保双方信息同步。                                                             | Stakeholder & Resource                                            |
| **HR Leader (Client)**                | **风险控制**：审批高风险配置变更，把控合规风险。                                                                                 | Operational Setup                                                 |
| **Internal Auditor**                  | **合规审计**：审查配置变更日志与历史快照，确保合规可追溯。                                                                       | Lifecycle & Audit                                                 |
| **System (Rule Engine)**              | **自动化执行**：自动生成日历、过滤服务选项、监控风险并强制执行状态流转。                                                         | All Modules                                                       |

## 5. 核心状态机 (Status Machine)

| 状态          | 业务定义             | 权限/约束                      |
| :------------ | :------------------- | :----------------------------- |
| **Draft**     | 草稿状态，配置未完成 | 仅 PM 可见，不可加人，不可发薪 |
| **Active**    | 正式运营中           | 全功能可用，规则引擎生效       |
| **Suspended** | 因欠费或违规暂停     | 停止发薪与服务，仅允许查询     |
| **Closing**   | 终止清算中           | 禁止新增业务，仅处理存量结算   |
| **Archived**  | 已归档               | 数据只读，保留审计记录         |

## 6. 核心流转逻辑

```mermaid
graph LR
    Draft --> Active
    Active --> Suspended
    Suspended --> Active
    Active --> Closing
    Suspended --> Closing
    Closing --> Archived
```
