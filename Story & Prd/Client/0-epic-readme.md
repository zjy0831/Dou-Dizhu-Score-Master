# Epic: Client 全生命周期管理 (Client Lifecycle Management)

## 1. 业务背景 (Background)

随着 Butter 系统从“订单驱动”转向“业务驱动”，Client (客户) 不仅是业务流的载体，更是运营的核心对象。本 Epic 旨在构建一套**立体化、全生命周期**的客户管理体系，解决以下核心痛点：

- **身份割裂**：缺乏统一的客户身份与多实体架构，导致跨国业务数据难以聚合。
- **运营低效**：运营人员需要在多个模块间跳转才能拼凑出客户全貌，缺乏一站式视图。
- **风控缺失**：缺乏严格的准入、停用和退出机制，容易产生合规漏洞（如服务已终止但权限未回收）。
- **体验枯燥**：传统的“表单式管理”难以满足现代 SaaS 平台的运营体验要求。

## 2. 核心价值 (Core Value)

本 Epic 通过构建**四大核心场景**，实现对客户资产的全方位治理：

1.  **统一实体模型 (Global Identity)**：支持多法律实体 (Legal Entities) 架构，满足复杂跨国客户的业务需求。
2.  **全景运营视图 (360 Insight)**：聚合人、财、事、物，提供一站式 Dashboard，实现“一眼看全，一键触达”。
3.  **状态机治理 (State Governance)**：通过严格的状态流转逻辑（Onboarding -> Active -> Suspended -> Terminated），自动化控制业务权限与风险。
4.  **合规闭环 (Compliance Loop)**：建立“终止预检”与“自动清理”机制，确保客户流失时的财务清算与合规退出无遗漏。

## 3. 功能场景概览 (Feature Scenarios)

本 Epic 拆分为以下四个独立的文档，覆盖客户管理的全流程：

| 文档链接 | 场景名称 | 核心能力描述 |
| :--- | :--- | :--- |
| **[1. 客户准入与初始化](./1-client-onboarding.md)** | **Client Onboarding** | 建立客户唯一档案、配置多实体架构、初始化首个管理员权限，完成“从 0 到 1”的接入。 |
| **[2. 日常运营与支持](./2-daily-operations.md)** | **Daily Operations** | 提供业务概览仪表盘 (Dashboard) 与统一资源视图 (Project/People/Invoice)，提升日常运营效率。 |
| **[3. 风控与合规审计](./3-risk-compliance.md)** | **Risk & Compliance** | 配置企业级安全策略 (SSO/2FA)、管理法律协议 (MSA)、执行风险熔断 (Suspend) 与审计支持。 |
| **[4. 客户流失与终止](./4-client-offboarding.md)** | **Client Offboarding** | 执行终止前的风险预检 (Pre-check)、状态变更后的资产自动清理与通知闭环，确保“安全着陆”。 |

## 4. 客户状态机定义 (Status Machine)

| 状态 | 业务定义 | 权限/约束 |
| :--- | :--- | :--- |
| **Draft** | 初始录入，信息不完整 | 无法登录，不可发起业务 |
| **Onboarding** | 准入审核或合同签署中 | 可登录查看进度，不可入职人才 |
| **Active** | 合同生效，业务正常进行 | 全功能可用 |
| **Suspended** | 因欠费或违规被人工封禁 | 禁止登录，流程挂起，数据只读 |
| **Terminating** | 已发起终止，处于清算/通知期 | 不可新增人才，处理存量结算 |
| **Terminated** | 正式合作过且已结束 | 账号注销，数据归档留存 |

## 5. 核心流转逻辑

```mermaid
graph LR
    Draft --> Onboarding
    Onboarding --> Active
    Active --> Suspended
    Suspended --> Active
    Active --> Terminating
    Suspended --> Terminating
    Terminating --> Terminated
    
    %% 废弃路径
    Draft -.-> Discarded
    Onboarding -.-> Discarded
```
