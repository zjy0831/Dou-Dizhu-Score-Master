# F1 全球身份治理与初始化 (Global Identity & Initialization)

## 全球唯一人员身份

1. 作为 Project Manager/SD/OC，我希望建立一个**唯一的人员身份**，确保当该人员跨国调动或离职重聘时，他/她的核心数据是唯一的，不需要重复创建。
2. 作为 SD/OC，我希望人员可以在**不同服务模式间灵活转换**（比如从 EOR 转为 GPO，或从全职转为 Contractor），并且能保留完整的职业历史记录，不用每次都重新录入。

## 人员初始化与同步

1. 作为 Project Manager/SD/OC/HR，我希望能**快速建立人员档案草稿**（Candidate/Employee），允许先填一部分信息占位，后续再补全，避免因为资料没收齐就卡住整个入职流程。
2. 作为 Project Manager/SD/OC/HR，我希望能够从第三方平台（如 ATS, CRM）**快速同步**人员信息，确保两个系统里的数据是一样的，减少手动输入的麻烦。

## 业务流程图

```mermaid
graph TD
    %% 1. 身份检查
    subgraph IdentityPhase [1. 身份检查与建立]
        direction TB
        Admin(("Project Manager/SD / OC")) --> CheckExist{"人员是否存在?"}

        CheckExist -- "不存在" --> CreatePerson["创建自然人 (Natural Person)"]
        CheckExist -- "已存在" --> MatchPerson["关联现有人员"]

        CreatePerson & MatchPerson --> CreateEngagement["建立业务契约 (Engagement)"]
    end

    %% 2. 信息完善
    subgraph InitPhase [2. 信息完善]
        direction TB
        CreateEngagement --> SaveDraft[保存为草稿]
        SaveDraft --> SyncData[同步或补全信息]
        SyncData --> SubmitAudit{提交审核?}

        SubmitAudit -- 通过 --> ActiveState[状态: 生效]
        SubmitAudit -- 驳回 --> SaveDraft
    end

    %% 3. 多重身份
    subgraph MultiRole [3. 多重身份/重聘]
        direction TB
        ActiveState --> NewRole["发起新契约 (重聘/调动)"]
        NewRole --> MatchPerson
    end
```
