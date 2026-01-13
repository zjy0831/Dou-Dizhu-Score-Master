# F3 干系人与资源管理 (Stakeholder & Resource Management)

## 业务参与人与权限指派

1. 作为 Project Manager/SD/OC，我希望在项目维度直接指定具体的**业务参与人**（包括 BIPO 人员、客户人员、供应商人员），并明确其在项目中的**数据可见范围**与**任务操作权限**，以便将业务精精确流转到具体经办人，而非依赖抽象的角色定义。

## 跨项目人员替换与交接

1. 作为 Project Manager/SD/OC，我希望跨项目批量管理**业务参与人**的更替，以便在发生人员变动或组织调整时，能将原负责人的所有**业务权限与待办事项**一键平移给继任者，确保交付工作的无缝衔接。

## 高级项目检索与资源查看

1. 作为 Project Manager/SD/OC/HR，我希望通过国家/地区、关联客户、服务类型（EOR/GPO/Contractor）及项目状态等多维度条件组合检索项目列表，并在统一的项目上下文中查看所有业务资源（如员工、候选人、请求、合同文档），以便于快速定位业务数据，无需在碎片化模块间跳转。

## 合规数据导出

1. 作为 Project Manager/SD/OC，我希望将检索到的项目列表及详情导出为符合合规要求的数据文件，以便于进行跨客户的业务盘点、资源调度统计以及响应特定法域的合规审计需求。

## 业务流程图

```mermaid
graph TD
    %% 1. 检索与访问
    subgraph SearchPhase [1. 项目检索与导出]
        direction TB
        OpsUser((SD / OC / PM)) --> SetFilter["设置筛选条件 (地区/客户/服务类型)"]
        SetFilter --> SearchProject[执行高级检索]

        SearchProject --> ViewList[查看项目列表]
        SearchProject --> ExportData[导出合规文件]

        ViewList --> EnterProject[进入特定项目详情]
    end

    %% 2. 角色与资源管理
    subgraph ManagePhase [2. 角色与资源管理]
        direction TB
        EnterProject --> AssignRole[指派/批量维护 Biz-Roles]
        EnterProject --> ViewAll["查看项目资源 (人/单/文)"]

        ViewAll --> OpsPerson["操作人员 (Onboarding)"]
        ViewAll --> OpsDoc[管理文档]
    end

    %% 数据聚合逻辑
    System[(数据中心)] -.->|"跨维度聚合"| ViewList
    System -.->|"上下文隔离"| ViewAll
```
