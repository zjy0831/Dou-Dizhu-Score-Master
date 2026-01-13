# F5 项目创建流程 (Project Creation Process)

本文档定义了新建项目（Create Project）的功能需求与交互流程。该功能旨在通过标准化的向导流程，帮助用户快速创建符合业务规范的项目实例。

---

## 1. 核心价值

*   **标准化流程**：通过分步向导（Wizard）引导用户完成设置，确保关键信息（如 Project Code, Client, Entity）的完整性与规范性。
*   **模板驱动**：基于 Service Type（EOR, GPO, Visa, Contractor）预置默认配置，减少人工录入错误，降低配置复杂度。
*   **自动化集成**：支持在创建阶段直接配置 HRMS 集成参数，打通业务系统与后端人力资源系统的连接。

---

## 2. 流程概览

创建流程共包含 7 个潜在步骤，系统根据选择的 **Service Type** 和配置动态调整显示的步骤。

| 步骤 ID | 步骤名称 | 适用场景 | 备注 |
| :--- | :--- | :--- | :--- |
| 1 | **Select Template** | 所有 | 选择业务模板，初始化服务类型 |
| 2 | **Basic Info** | 所有 | 填写项目基础信息、客户、实体等 |
| 3 | **Assignee Settings** | 所有 | *（规划中）* 指派项目成员角色 |
| 4 | **Business Settings** | 非 GPO | 配置业务规则（币种、签证、津贴等） |
| 5 | **HRMS Integration** | EOR, GPO | 配置 HRMS 系统对接参数 |
| 6 | **Payroll Cycle** | EOR, GPO | 配置薪资周期（若未开启 HRMS Payroll） |
| 7 | **Review** | 所有 | 预览确认并提交 |

---

## 3. 详细功能需求

### 3.1 Step 1: Select Template (选择模板)

*   **功能**：展示系统预置的项目模板卡片。
*   **展示内容**：模板名称、Service Type（EOR/GPO/Global Visa/Contractor）、描述信息。
*   **逻辑**：用户选择模板后，系统将加载该模板的 `defaultConfig` 并锁定项目的 `serviceType`。

### 3.2 Step 2: Basic Info (基本信息)

**字段定义**：

| 板块 | 字段 | 类型 | 必填 | 逻辑/备注 |
| :--- | :--- | :--- | :--- | :--- |
| **Project Info** | Client | Select | 是 | 选择后自动关联 Client 的 Location 和 Legal Entity 信息 |
| | Service Type | Input | 是 | 只读，由模板决定 |
| | Location | Select | - | 级联选择，仅非 Contractor Service 显示 |
| | Project Name | Input | 是 | |
| | Project Code | Input | 是 | **自动生成**，规则：`ClientCode-CountryCode-ServiceCode-Random` (只读) |
| **Local Service** | Local Service | Select | 否 | 选择服务等级 (Standard/Premium 等) |
| **Entity Info** | Entity | Select | 否 | Provider Entity，支持多选，仅 EOR/GPO 显示 |
| **BIPO Info** | Contract Signing Party | Select | 是 | 签约主体 (BIPO Entity) |
| | BIPO Project Manager | Select | 否 | 指定 BIPO 侧项目经理 |

### 3.3 Step 3: Assignee Settings (指派设置)

*   *当前版本预留位置，用于指派 Service Delivery (SD), Payroll Specialist 等角色。*

### 3.4 Step 4: Business Settings (业务配置)

根据 Service Type 不同，展示不同的配置项。

#### A. Contractor Service (COR)
*   **Supplementary Country**: 多选，补充服务国家/地区。
*   **Additional Contractor Fee Currency**: 多选，额外费用币种。
*   **Invoice Submitter**: 单选 (Contractor / Client / BIPO)。

#### B. EOR / Global Visa (非 COR)
*   **Currency**: 多选，项目支持的币种。
    *   *说明*: The 'Currency' field options used for setting candidate information. If not configured here, all currency options will be available in the candidate information.
*   **Candidate Manager Type**: 多选 (Line Manager, HR Manager 等)。*(Global Visa 不显示)*
    *   *说明*: This field is used to filter the manager types in candidate manager information. If not filled in, all manager types will be displayed.
*   **Allowance Type**: 多选，允许的津贴类型 (Transport, Meal 等)。*(Global Visa 不显示)*
    *   *说明*: Please configure the applicable HRMS allowance items for candidates in this project. Configure this field only after setting up the HRMS integration information.
*   **Visa Settings**:
    *   Work Visa Renew Reminder (Days): 输入数字，签证到期提醒阈值。
        *   *说明*: Set the number of days before visa expiration for renewal reminder.
    *   Supported Employment Visa: 多选 (EP, SP, WP)。
    *   Supported Dependant Visa: 多选 (DP, LTVP)。
*   **Contract Renewal Settings**: *(Global Visa 不显示)*
    *   Contract Renewal Reminder (Days): 输入数字，合同续签提醒阈值。

### 3.5 Step 5: HRMS Integration (HRMS 集成)

仅 **EOR** 和 **GPO** 类型项目显示此步骤。

*   **Enable Integration**: 开关，开启后显示详细配置。
*   **Environment & Entity**:
    *   Environment: UAT / Production。
    *   HRMS Company Code: 对应 HRMS 中的公司代码。
    *   Display in Payroll Business: 开关。
*   **Business Settings (Mapping)**:
    *   Contract Letter Code / Offer Letter Code。
    *   Employee Web Role Code (默认: WEB_ROLE)。
    *   Visa Attachment Type Code (默认: AT_VISA)。
    *   HRMS Time Zone。
*   **Payroll Settings**:
    *   Payroll From HRMS: 开关。开启后需配置 `Payroll Group Code` 和 `Pay Period Code`。

### 3.6 Step 6: Payroll Cycle (薪资周期)

**显示条件**：
1.  Service Type 为 **EOR** 或 **GPO**。
2.  **且** (HRMS Integration 未开启 **或** HRMS Payroll 未开启)。

**字段定义**：
*   **Frequency**: Monthly / Bi-weekly。
*   **Cut-off Day**: 每月/每周期截止日。
*   **Pay Day**: 发薪日。

### 3.7 Step 7: Review (预览)

*   **功能**：汇总展示上述步骤填写的所有信息。
*   **操作**：
    *   **Back**: 返回上一步修改。
    *   **Create Project**: 提交数据，创建项目（初始状态为 `Draft`），跳转至项目列表。

---

## 4. 逻辑规则总结

### 4.1 步骤跳过逻辑 (Step Skipping)

| 条件 | 结果 |
| :--- | :--- |
| `ServiceType` NOT (`EOR` OR `GPO`) | 跳过 **HRMS Integration** 步骤 |
| `ServiceType` IS `GPO` | 跳过 **Business Settings** 步骤 (GPO通常仅做算薪，业务配置较少) |
| (`ServiceType` NOT (`EOR` OR `GPO`)) <br>OR (`HRMS.Enabled` IS True) | 跳过 **Payroll Cycle** 步骤 (非薪资业务或薪资由 HRMS 接管) |

### 4.2 字段显隐逻辑

*   **Entity Info**: 仅 EOR/GPO 显示，Contractor/Global Visa 隐藏。
*   **Visa/Allowance/Contract Settings**: Global Visa 业务中隐藏部分不相关字段。
*   **HRMS Payroll Settings**: 仅当 HRMS Integration 开启时可用。
