# F5 生命周期与审计 (Lifecycle & Audit)

## 生命周期管控

1. 作为 Project Manager/SD / OC，我希望清晰管理项目从创建、运行到归档的全生命周期状态流转，并控制不同状态下的业务权限，以便于确保核心业务（如发薪、Onboarding）仅在有效阶段开展，规避风险。

## 合规审计

1. 作为 BIPO Internal Auditor，我希望查看关键配置变更的不可篡改审计日志和特定时间点的配置快照，以便于在应对审计或纠纷时提供确凿的历史证据。

## 业务流程图

```mermaid
graph TD
    %% 1. 状态变更
    subgraph StateChange [1. 状态流转]
        direction TB
        PM((Project Manager/SD / OC)) --> ChangeState[变更项目状态]
        ChangeState -- "Suspend" --> LockOps[锁定业务权限]
        ChangeState -- "Archive" --> ArchiveData[归档数据]
    end

    %% 2. 审计记录
    subgraph AuditLog [2. 审计记录]
        direction TB
        ChangeState -.->|触发记录| AuditSystem[(审计系统)]
        ConfigChange[修改关键配置] -.->|触发记录| AuditSystem
        
        AuditSystem --> GenLog[生成不可篡改日志]
        AuditSystem --> GenSnapshot[生成配置快照]
    end

    %% 3. 审计查询
    subgraph AuditQuery [3. 审计查询]
        direction TB
        Auditor((BIPO Internal Auditor)) --> SearchLog[搜索审计日志]
        SearchLog --> ViewSnapshot[查看历史快照]
        ViewSnapshot --> Evidence[获取合规证据]
    end
```
