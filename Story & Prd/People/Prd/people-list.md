# PRD: People 列表 (Global Roster)

## 1. 业务背景 (Background)
根据 [Epic: People 全方位人才管理](../Story/0-epic-readme.md) 及 [F2 全方位生命周期管理](../Story/2-lifecycle-management.md)，People 列表是 HR Leader、SD、OC 及 Project Manager 进行全球人力盘点、状态监控和风险管理的统一入口。

系统需要支持跨客户、跨地域、跨服务模式（EOR/GPO/Contractor）的混合管理，并提供风险预警（如签证/合同到期）的直观展示。

## 2. 用户角色 (User Roles)

| 角色 | 核心需求 | 来源 |
| :--- | :--- | :--- |
| **HR Leader** | 查看全球各分公司、各项目的全员名册，进行人力成本与分布盘点。 | Story F2 |
| **SD / OC** | 跨客户、跨地域监控员工状态，处理待办与风险（如签证到期）。 | Story F2, F3 |
| **Project Manager** | 查看所属项目下的员工名单及状态。 | Story F2 |

## 3. 功能需求 (Functional Requirements)

页面采用 **双重标签页 (Dual Tab Navigation)** 结构，支持用户从“服务模式”和“数据范围”两个维度同时切换视图。

### 3.1 导航结构 (Navigation Structure)

页面顶部设有 **统一导航栏**，**Service Type Tabs (服务类型标签)** 和**Scope Switcher (范围切换)** 位于同一层级，支持组合筛选。

*   **Scope Switcher (范围切换)**:
    *   **My**: 仅展示我负责的（Direct Reports 或 Managed Projects）。
    *   **Team**: 展示本部门或本区域团队负责的数据。
    *   **Support**: 展示我有权限查看的所有数据（全公司/全租户）。

*   **Service Type Tabs (服务类型标签)**:
    *   **All**: 查看所有类型的人员 (Unified View)。
    *   **EOR Candidate/Employees**: 合并展示 EOR 模式下的候选人和正式员工。
        *   *Sub-switch*: **Candidates** | **Employees** (在此 Tab 下切换查看)。
    *   **GPO Employees**: 仅展示 GPO 业务下的员工。
    *   **Contractors**: 仅展示 Contractor 模式下的外部/灵活用工人员。
    *   **Applicants**: 仅展示仅办理签证服务的申请人。

**交互逻辑**: Scope Switcher 和 Service Type Tabs 平级展示，用户可同时选择 Scope 和 Service Type（例如 `All` + `Team`，或 `EOR` + `My`）。

### 3.2 列表视图定义 (List Views)

根据一级标签的选择，列表展示不同的字段与筛选条件。

#### Tab 1: All
*   **筛选栏**: 通用筛选 (Search, Country, Service Type)。
*   **列表字段**: 包含核心字段 (Name, Service Type, Location, Entity, Status, Actions)。

#### Tab 2: EOR Candidate/Employee

在此 Tab 下，用户可以通过子开关 (Sub-switch) 切换查看 **Candidates** 或 **Employees**。

**Sub-view: Candidates**

*   **筛选栏 (Filters)**:
    *   **Search**: 支持 Candidate Name 模糊搜索。
    *   **Status**: `Draft`, `Created`, `Onboarding`, `Withdrawn`。
    *   **Country**: All Countries / Specific Country。
*   **列表字段**:

| 字段名称 | 说明 | 交互 |
| :--- | :--- | :--- |
| **Location** | 国旗图标 + 国家名称 | - |
| **Candidate** | 姓名 (Name) | 点击跳转至详情页 |
| **Nationality** | 国旗图标 + 国籍名称 | - |
| **Category** | **LOCAL** / **EXPAT** 标签 | - |
| **Entity** | 雇佣实体名称 | - |
| **Join Date** | 预计入职日期 | - |
| **Status** | 当前状态 | Draft/Onboarding/Withdrawn |
| **Actions** | Submit Request | 快捷操作按钮 |

**Sub-view: Employees**

*   **筛选栏 (Filters)**:
    *   **Search**: 支持 Employee Name 模糊搜索。
    *   **Status**: `Active`, `Inactive`。
    *   **Country**: All Countries / Specific Country。
*   **列表字段**:

| 字段名称 | 说明 | 交互 |
| :--- | :--- | :--- |
| **Location** | 国旗图标 + 国家名称 | - |
| **Employee** | 姓名 (Name) | 点击跳转至详情页 |
| **Nationality** | 国旗图标 + 国籍名称 | - |
| **Category** | **LOCAL** / **EXPAT** 标签 | - |
| **Entity** | 雇佣实体名称 | - |
| **Join Date** | 入职日期 | - |
| **Contract Exp.** | 合同到期日 | - |
| **Visa Exp.** | 签证到期日 | - |
| **Exit Date** | 离职日期 | - |
| **Status** | 当前状态 | Active/Inactive |
| **Actions** | Submit Request | 快捷操作按钮 |

#### Tab 3: GPO Employees

*   **筛选栏 (Filters)**:
    *   **Search**: 支持 Employee Name 模糊搜索。
    *   **Status**: `Active`, `Inactive`。
    *   **Country**: All Countries / Specific Country。
*   **列表字段**: (参考 EOR Employees，可能根据 GPO 业务特点略有调整)

| 字段名称 | 说明 | 交互 |
| :--- | :--- | :--- |
| **Location** | 国旗图标 + 国家名称 | - |
| **Employee** | 姓名 (Name) | 点击跳转至详情页 |
| **Nationality** | 国旗图标 + 国籍名称 | - |
| **Entity** | 客户实体名称 (GPO Client Entity) | - |
| **Join Date** | 入职日期 | - |
| **Status** | 当前状态 | Active/Inactive |
| **Actions** | View Details | 快捷操作按钮 |

#### Tab 4: Contractors

*   **筛选栏 (Filters)**:
    *   **Search**: 支持 Contractor Name 模糊搜索。
    *   **Status**: `Draft`,`Pre-Service`, `In Service`, `Terminated`。
*   **列表字段**:

| 字段名称 | 说明 | 交互 |
| :--- | :--- | :--- |
| **Contractor** | 姓名 (Name) | 点击跳转至详情页 |
| **Landing Service Country/Region** | 国旗图标 + 服务落地国家 | - |
| **Nationality** | 国旗图标 + 国籍名称 | - |
| **Contract Start Date** | 合同开始日期 | - |
| **Contract End Date** | 合同结束日期 | - |
| **Status** | 当前状态 | Pre-Service / In Service / Terminated |
| **Actions** | Submit Request | 快捷操作按钮 |

#### Tab 5: Applicants

*   **筛选栏 (Filters)**:
    *   **Search**: 支持 Applicant Name 模糊搜索。
    *   **Status**: `Draft`,`Active`, `Inactive`。
    *   **Country**: All Countries / Specific Country。
*   **列表字段**:

| 字段名称 | 说明 | 交互 |
| :--- | :--- | :--- |
| **Location** | 国旗图标 + 申请国家 | - |
| **Applicant** | 姓名 (Name) | 点击跳转至详情页 |
| **Visa Name** | 签证名称 (如 Employment Pass) | - |
| **Issue Date** | 签发日期 | - |
| **Expire Date** | 到期日期 | - |
| **Issuing Country/Region** | 签发国家/地区 | - |
| **Status** | 当前状态 | Active / Inactive |
| **Actions** | Submit Request | 快捷操作按钮 |

### 3.3 统计看板 (Mini Dashboard)

*   **Total Headcount**: 当前 Tab 组合下的总人数。
*   **Active / In Service**: 在职人数。
*   **Risk Alerts**: 存在合规风险（签证/合同）的人数总和。

## 4. 业务逻辑 (Business Logic)

1.  **权限隔离 (Scope Logic)**:
    *   **My**: 查询 `Owner = CurrentUser` 或 `Manager = CurrentUser` 的记录。
    *   **Team**: 查询 `Department = CurrentUser.Department` 或 `Region = CurrentUser.Region` 的记录。
    *   **All**: 查询全量数据（受 RBAC 限制，如仅能看特定 Client）。
2.  **数据源过滤 (Service Type Logic)**:
    *   **EOR**: `ServiceType = 'EOR'`。
    *   **COR**: `ServiceType = 'Contractor'`。
    *   **Global Visa**: `ServiceType = 'Global Visa'` (或 `ServiceOnly = 'Visa'`)。
3.  **风险预警**:
    *   在 EOR 视图中，重点监控 `Contract Exp.` 和 `Visa Exp.`。
    *   在 Global Visa 视图中，重点监控 `Expire Date`。

## 5. 交互设计参考

*   **Empty State**: 无数据时，提供对应类型的 "Create" 引导按钮。
*   **Loading**: 骨架屏加载。
*   **Pagination**: 支持分页（每页 10/20/50/100 条）。
*   **Export**: 支持将当前筛选结果导出为 Excel/CSV。
