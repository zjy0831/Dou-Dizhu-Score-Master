# PRD: People 详情 (360 Profile)

## 1. 业务背景 (Background)
根据 [Epic: People 全方位人才管理](../Story/0-epic-readme.md) 及 [F2 全方位生命周期管理](../Story/2-lifecycle-management.md)，People 详情页是展示员工全生命周期数据的核心页面。

本页面需要聚合“自然人 (Natural Person)”的静态属性与“业务契约 (Engagement)”的动态记录，适配 **EOR Employee**、**COR Contractor** 和 **Global Visa Applicant** 三种不同身份的展示需求。

## 2. 用户角色 (User Roles)

| 角色 | 核心需求 | 来源 |
| :--- | :--- | :--- |
| **HR / SD / OC** | 查看职业生涯时间轴、业务记录、合规文件，发起变更（调薪/续签/离职）。 | Story F2 |
| **Employee** | (通过员工门户) 查看个人档案、工资单及合同。 | Story F4 |
| **Auditor** | 查看字段变更历史与操作日志。 | Story F2 |

## 3. 页面结构与功能 (Page Structure & Features)

页面采用 **Header + Tabs** 的布局结构。

### 3.1 头部信息 (Header)

固定展示员工最关键的识别信息与状态。

*   **基本信息**: 姓名 (Native/English), 员工 ID, 职位 (Job Title).
*   **业务属性**:
    *   **Service Type**: EOR / Contractor / Global Visa.
    *   **Category**: **LOCAL** / **EXPAT** (仅 EOR).
    *   **Entity**: 雇佣实体 (仅 EOR).
*   **状态标签**:
    *   EOR: `Draft` / `Created` / `Onboarding` / `Withdrawn` / `Active` / `Inactive`.
    *   COR: `Pre-Service` / `In Service` / `Terminated`.
    *   Visa: `Active` / `Inactive`.
    *   Risk Flags: Visa Warning, Contract Warning.
*   **联系方式**: 邮箱, 电话, 工作地点 (Location/Landing Country).
*   **快捷操作 (Primary Actions)**:
    *   **Initiate Change**: 发起变更（调薪、转正、晋升）。
    *   **Offboard**: 发起离职。
    *   **Renew**: 发起续签。

### 3.2 功能标签页 (Tabs)

#### Tab 1: 概览 (Overview)
*   **Timeline (生涯时间轴)**: 可视化展示关键节点，根据人员类型展示不同内容：
    *   **EOR Employee**: 入职日期 (Join Date) -> 调薪日期 (Salary Revision) -> 合同续签日期 (Contract Renewal) -> 签证续签日期 (Visa Renewal) -> 离职日期 (Exit Date)。
    *   **COR Contractor**: 合同开始日期 (Contract Start) -> 合同续签日期 (Contract Renewal) -> 服务终止日期 (Service Termination)。
    *   **Global Visa Applicant**: 不展示时间轴 (No Timeline)。
*   **Requests**:
    *   **Default View**: 默认展示状态为 `Overdue` 和 `New Required` 和 `In Progress` 的服务请求。
    *   **View All**: 点击 "View All" 按钮查看所有历史及当前服务请求。
    *   **Actions**: 每个请求提供操作按钮以查看详情 (View Details)。
 
*   **Quick Operations (常用操作)**: 
    *   提供快速访问核心信息的入口。
    *   **Examples**: View Contracts (查看合同), View Job Info (查看工作信息), View Visa Records (查看签证记录).
*   **Request Actions (请求操作)**: 仅展示与 Request 相关的操作。
    *   **Created Status**: Initiate Onboarding (发起入职).
    *   **Active Employee**: Initiate Visa Renewal (发起签证续签), Initiate Offboarding (发起离职).
    *   **Contractor**: Initiate Contract Renewal (发起合同续签), Initiate Termination (发起终止服务).

#### Tab 2: 个人档案 (Personal Info)
展示归属于 **Natural Person** 的唯一信息：
*   **Identity**: 出生日期, 国籍, 性别, 证件号码 (Passport/ID).
*   **Contact**: 居住地址, 紧急联系人.
*   **Bank**: 银行账户信息 (Global Bank Details).

#### Tab 3: 业务信息 (Job & Pay / Visa Info)
根据 Service Type 展示不同内容：

*   **EOR Employee**:
    *   **Job Details**: Department, Reporting Line (Manager), Cost Center.
    *   **Compensation**: 薪资信息 (Payroll Information).
        *   Fields: Effective Date, Pay Mode, Pay Type, Salary Currency, Monthly Gross Salary, Commission/Bonus, Other Allowances.
    *   **Contract Records**: 合同记录列表 (List View)。
        *   Fields: Nature, Type, Start Date, End Date, Attachment.
    *   **Work Visa Records**: 签证记录列表 (List View)。
        *   Fields: Type, No, Issuing Country, Issue Date, Expire Date, Attachment.
    *   **Employment Terms**: 试用期条款, 通知期 (Notice Period).
*   **COR Contractor**:
    *   **Contract Records**: 合同记录列表 (List View)。
        *   Fields: Start Date, End Date, Payment Date, Fee Currency, Fee, Agreement Attachment.
    *   **Bank Information**: 银行账户信息 (Specific for Contractor Payment).
        *   Fields: Bank Name, Account Number, SWIFT, IBAN, Holder Name, Branch Info, etc.
    *   **Project Info**: Assigned Project, Reporting Line.
*   **Global Visa Applicant**:
    *   **Work Visa Records**: 签证记录列表 (List View)。
        *   Fields: Type, No, Issuing Country, Issue Date, Expire Date, Attachment.
    *   **Application Info**: Application Status, Sponsor Entity.

#### Tab 4: 合规文档 (Documents)
基于目录结构管理所有文件，支持预览与下载：
*   **Contracts**: 劳动合同, 补充协议.
*   **Compliance**: 签证文件, 工作许可, 背景调查报告.
*   **Payroll**: 工资单 (Payslips), 税单 (Tax Forms).
*   **Personal**: 身份证件副本, 学历证明.

#### Tab 5: 变更审计 (History & Audit)
*   **变更日志**: 记录所有字段的修改历史。
    *   格式: `[Time] [User] changed [Field] from [Old Value] to [New Value]`.
*   **操作日志**: 记录关键动作（如 "Sent Offer Letter", "Approved Leave"）。

## 4. 关键业务逻辑

### 4.1 自然人与契约的分离展示
*   **Personal Info** Tab 的数据属于 Natural Person。修改此处数据（如手机号），若该自然人有多个 Engagement，所有关联账号的联系方式应同步更新（或提示用户选择同步）。
*   **Job & Pay** Tab 的数据属于 Engagement。仅影响当前的雇佣关系。

### 4.2 权限控制 (RBAC)
*   **敏感字段隐藏**: 薪资 (Salary) 和 证件号 (ID Number) 需根据角色权限进行脱敏（Masking）或隐藏。
*   **Employee View**: 员工本人登录时，仅能看到允许自助查看的字段（Story F4），且不可编辑只读字段（如薪资）。

### 4.3 业务发起
*   点击 "Initiate Change" 并非直接修改数据库，而是启动一个 **Request/Workflow**。
*   审批通过后，系统自动更新对应字段，并在 Timeline 和 Audit Log 中写入记录。

## 5. 关联文档
*   [创建 People (Create People)](./create-people.md)
*   [People 列表 (People List)](./people-list.md)
