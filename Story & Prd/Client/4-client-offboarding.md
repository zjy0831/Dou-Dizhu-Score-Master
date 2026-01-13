# 客户流失与终止 (Client Offboarding)

## 终止预检与风险阻断

1. 作为 Project Manager/SD/OC，在正式发起终止流程前，我希望知晓所有存量风险（如：未结清的账单、未离职的 EOR 员工、进行中的签证申请），以防止遗留严重的合规或财务问题。

## 服务终止与资产清理

1. 作为 Project Manager/SD/OC，当确认为客户终止服务时，我可以将客户状态变更为 **Terminated**，以便触发系统自动作业，清理或归档所有访问权限与敏感数据资产，确保业务退出的彻底性与合规性。

## 终止通知与闭环

1. 作为 HR/Client Administrator，我希望在服务正式终止后，能收到明确的 **终止通知**，以便确认业务关系已解除，并及时安排后续的内部交接事宜。

## 业务流程图

```mermaid
graph TD
    %% 1. 发起终止
    subgraph InitPhase [1. 发起终止]
        direction TB
        Admin((Project Manager/SD/OC)) --> RequestTerm[发起终止流程]
        RequestTerm --> SystemCheck[触发系统预检]
    end

    %% 2. 风险检查 (Pre-check)
    subgraph CheckPhase [2. 风险预检]
        direction TB
        SystemCheck --> CheckBill{有未结账单?}
        SystemCheck --> CheckEmp{有在职员工?}
        SystemCheck --> CheckTask{有进行中任务?}

        CheckBill -- Yes --> BlockTerm[阻断终止: 提示清算财务]
        CheckEmp -- Yes --> BlockTerm[阻断终止: 提示离职员工]
        CheckTask -- Yes --> BlockTerm[阻断终止: 提示结单]

        BlockTerm --> ManualFix[人工处理遗留项]
        ManualFix --> RequestTerm
    end

    %% 3. 执行终止
    subgraph ExecPhase [3. 执行终止]
        direction TB
        CheckBill -- "No (Pass)" --> ConfirmTerm{确认终止?}
        CheckEmp -- "No (Pass)" --> ConfirmTerm
        CheckTask -- "No (Pass)" --> ConfirmTerm

        ConfirmTerm -- 确认 --> UpdateState[更新状态: Terminated]
        UpdateState --> RevokeAccess[回收系统权限/API]
        RevokeAccess --> ArchiveData[归档历史数据]
        ArchiveData --> Notify[发送终止通知]

        Notify --> ClientHR((HR))
    end
```
