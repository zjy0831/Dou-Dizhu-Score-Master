# F2 全方位生命周期管理 (Lifecycle Management)

## 全球名册与透视

1. 作为 HR Leader，我希望查看**全球各分公司、各项目的全员名册**，并能按地区、服务模式（EOR/GPO/Contractor）快速筛选，方便我进行人力盘点和算清楚人力成本。
2. 作为 SD/OC，我希望能**跨客户、跨地域**查看所有员工的分布情况，这样我能随时监控整体的工作负载，确保给客户的服务不掉链子。

## 360 全景洞察与业务闭环

1. 作为 HR/SD/OC，我希望在员工详情页看到完整的**职业生涯时间轴**，从入职、晋升到续签、离职的所有节点都清清楚楚，处理个案时能查到以前的历史。
2. 作为 HR/SD/OC，我希望能直接查看员工关联的所有**业务记录**（如薪资变动、岗位变动、合同、签证）和**法律文件**，不用在系统里到处翻找。
3. 作为 HR/SD/OC，我希望在看员工档案时，能**直接发起**相关的业务操作（如调薪、离职、续签），点一下就能办业务，不用切换页面。

## 变更审计

1. 作为 SD/OC/HR/BIPO Internal Auditor，我希望查看人员档案关键信息的**变更历史和操作人**，万一有争议或者要审计，能查清楚是谁改的、什么时候改的。

## 业务流程图

```mermaid
graph TD
    %% 1. 查找与筛选
    subgraph SearchPhase [1. 查找与筛选]
        direction TB
        User(("HR/SD / OC")) --> GlobalSearch["筛选全员名册 (地区/模式)"]
        GlobalSearch --> ViewDetails["查看员工详情"]
    end

    %% 2. 查看详情
    subgraph InsightPhase [2. 查看详情]
        direction TB
        ViewDetails --> ViewTimeline["查看生涯时间轴"]
        ViewDetails --> ViewRecords["查看业务记录 (薪资/合同)"]
        ViewDetails --> ViewDocs["查看合规文件"]
        ViewDetails --> ViewAudit["查看变更历史"]
    end

    %% 3. 办理业务
    subgraph ActionPhase [3. 办理业务]
        direction TB
        ViewTimeline --> StartAction["发起业务 (调薪/离职/续签)"]
        ViewRecords --> StartAction
        StartAction --> UpdateStatus["更新档案状态"]
        UpdateStatus -.->|自动记录| ViewAudit
    end
```
