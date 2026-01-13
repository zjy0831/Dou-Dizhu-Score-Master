# F6 项目详情与资源聚合 (Project Detail & Resource Aggregation)

本文档定义了项目详情页（Project Detail Page）的功能需求。该页面作为项目管理的控制台，聚合了配置管理、资源概览及风险监控三大核心能力。

---

## 1. 核心价值

*   **集中管控**：在一个页面内查看和管理项目的所有生命周期配置，避免配置散落在不同入口。
*   **资源聚合**：以项目为维度聚合人（People）、事（Requests）、物（Documents），提供上下文一致的业务视图。
*   **主动风控**：通过仪表盘主动推送临期风险（签证/合同），将“被动查询”转变为“主动提醒”。

---

## 2. 功能模块详情

### 2.1 Settings (配置管理)

**需求描述**：
用户需要查看项目创建阶段设定的所有参数，并根据业务变化进行调整。

**功能细分**：

| 板块 | 字段/内容 | 操作权限 | 备注 |
| :--- | :--- | :--- | :--- |
| **Header / Basic Info** | **Project Info**: Client, Service Type, Location, Project Name, Project Code, Status<br>**Local Service Info**: Local Service<br>**Entity Info**: Entity (Provider Entity)<br>**BIPO Info**: Contract Signing Parties, BIPO Project Manager | PM/SD: 编辑 Name/Status/Local Service/Entity/BIPO Info<br>HR: 只读 | Location, Service Type, Client 创建后不可变；Location, Entity 字段根据 Service Type 动态显示 |
| **Business Settings** | **General**: Currency, Candidate Manager Type, Allowance Type<br>**Visa & Alerts**: Supported Employment/Dependant Visa, Visa/Contract Renewal Reminder<br>**Contractor Specific**: Supplementary Country, Invoice Submitter, Fee Currency | PM/SD: 编辑<br>HR: 不可见 | 字段根据 Service Type 动态显示 |
| **HRMS Integration** | Enabled/Disabled, Entity Code, Web Role Code | PM/Tech: 编辑<br>HR: 不可见 | 仅 EOR/GPO 涉及 |

### 2.2 资源聚合视图 (Resource Aggregation)

**需求描述**：
用户需要在项目上下文中查看关联的业务资源，支持根据业务类型动态适配展示内容。

**Tab 页签设计**：

1.  **People (人员)** (Icon: Users)
    *   **字段定义 (按业务类型)**：
        *   **EOR Employees**:
            *   Location (国家/地区)
            *   Employee (姓名)
            *   Nationality (国籍)
            *   Category (Local/Expat)
            *   Entity (法人实体)
            *   Join Date (入职日期)
            *   Contract Exp. (合同到期日) - *即将过期标红显示*
            *   Visa Exp. (签证到期日) - *即将过期标红显示*
            *   Exit Date (离职日期)
            *   Status (Active/Onboarding/Terminated)
            *   Actions (More - Three Dots)
                *   Work Visa Renew
                *   Work Visa Cancel Renew
                *   Contract Renew
        *   **COR Contractors**:
            *   Contractor (姓名)
            *   Landing Service Country/Region (落地服务国家/地区)
            *   Nationality (国籍)
            *   Contract Start Date (合同开始日期)
            *   Contract End Date (合同结束日期) - *即将过期标红显示*
            *   Status (In Service/Terminated/Pre-Service)
            *   Actions (Submit Request)
        *   **Global Visa Applicant**:
            *   Location (国家/地区)
            *   Applicant (申请人姓名)
            *   Visa Name (签证名称)
            *   Issue Date (签发日期)
            *   Expire Date (到期日期) - *即将过期标红显示*
            *   Issuing Country/Region (签发国家/地区)
            *   Status (Active/Inactive)
            *   Actions (Submit Request)
    *   **交互**：
        *   点击人员姓名跳转至人员详情页。
        *   点击 "Three Dots" 展开操作菜单，包含以下按钮：
            *   **Work Visa Renew**
            *   **Work Visa Cancel Renew**
            *   **Contract Renew**
        *   **筛选 (Filters)**:
            *   支持按 **Name** (姓名) 搜索。
            *   支持按 **Status** (状态) 筛选。
            *   **Employee Tab 专属**: 提供快速筛选功能，可筛选 "Expiring Visa" (即将过期的签证) 和 "Expiring Contract" (即将过期的合同)。

2.  **Payroll Info (薪资信息)** (Icon: CreditCard)
    *   **标题**：Payroll Info
    *   **位置**：People Tab 之后。
    *   **内容**：展示项目相关的薪资周期、发薪日倒计时及历史薪资记录概览。

3.  **Stakeholders Permission (干系人权限)** (Icon: Shield)
    *   **标题**：Stakeholders Permission
    *   **位置**：Payroll Info Tab 之后。
    *   **内容**：管理项目干系人及其权限配置。

4.  **Report (报表)** (Icon: BarChart)
    *   **标题**：Report
    *   **位置**：Stakeholders Permission Tab 之后。
    *   **内容**：提供项目维度的人员、财务及合规报表。
        *   **Headcount Report**: 月度人员变动统计（入职/离职）。
        *   **Payroll Report**: 薪资成本分析、总额与净额对比、成本差异分析。
        *   **Compliance Report**: 签证/合同到期预警报表、文档合规性检查。

5.  **Documents (文档)** (Icon: FileText)
    *   **内容**：项目层级的合同（MSA, SOW）、政策文件（Employee Handbook）、发票（Invoices）。

### 2.3 项目状态管理 (Project Status Lifecycle)

**需求描述**：
管理项目的全生命周期状态流转，支持草稿保存、启用/停用切换及废弃终止流程。

**状态定义**：
*   **Draft (草稿)**: 项目创建未完成或未正式发布。
*   **Active (有效)**: 项目正常运行中。
*   **Suspended (失效/暂停)**: 项目暂时停止服务，但未终止。
*   **Closing (废弃中/结项中)**: 项目进入终止服务流程（结算中）。
*   **Archived (已归档)**: 项目已彻底结束并归档，数据只读。

**状态流转图**：

```mermaid
stateDiagram-v2
    [*] --> Draft: 创建项目
    
    Draft --> Active: 发布/激活
    
    Active --> Suspended: 暂停/失效
    Suspended --> Active: 恢复/有效
    
    Active --> Closing: 废弃/终止
    Suspended --> Closing: 废弃/终止
    
    Closing --> Archived: 完成结算归档
    
    Archived --> [*]
```

**流转规则**：
1.  **创建 (Create)**: 初始化为 Draft 状态。
2.  **激活 (Activate)**: 从 Draft 转为 Active，项目正式生效。
3.  **失效/暂停 (Suspend)**: Active 转为 Suspended，暂停服务（如欠费、临时调整）。
4.  **恢复 (Reactivate)**: Suspended 转回 Active。
5.  **废弃 (Terminate)**: 从 Active 或 Suspended 进入 Closing 状态，开始进行离职/结算处理。
6.  **归档 (Archive)**: Closing 处理完毕后转为 Archived。

---

## 3. 业务流程与交互图

```mermaid
graph TD
    subgraph ProjectDetail [项目详情页]
        direction TB
        
        Header[Header: 基本信息与状态]
        
        subgraph Tabs [资源与配置 Tabs]
            Tab1[Tab: Settings]
            Tab2[Tab: People]
            Tab3[Tab: Payroll Info]
            Tab4[Tab: Stakeholders Permission]
            Tab5[Tab: Report]
            Tab7[Tab: Documents]
        end
        
        Header --> Tabs
        
        Tab1 -->|点击编辑| EditDrawer[配置修改抽屉]
        Tab2 -->|点击人员/筛选| EmpProfile[人员详情页]
        
        EditDrawer -->|保存| UpdateConfig[更新项目配置]
    end
```

---

## 4. 角色权限矩阵 (Role Matrix)

| 功能点 | Project Manager / SD / OC | HR (Client) |
| :--- | :--- | :--- |
| **查看项目详情** | ✅ | ✅ (仅限授权项目) |
| **修改配置 (Config)** | ✅ | ❌ (部分可见，不可改) |
| **查看 People 列表** | ✅ (所有字段) | ✅ (脱敏敏感薪资信息) |
| **查看 Requests** | ✅ | ✅ (仅限自己发起的或需审批的) |
| **接收风险提醒** | ✅ (Visa/Contract/Probation) | ✅ (Visa/Contract) |

