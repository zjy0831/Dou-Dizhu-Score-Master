# PRD: 创建 People (Identity & Onboarding)

## 1. 业务背景 (Background)
根据 [Epic: People 全方位人才管理](../Story/0-epic-readme.md) 及 [F1 全球身份治理与初始化](../Story/1-identity-initialization.md)，创建 People 是人才进入系统的第一步。

核心挑战在于**避免身份重复**与**支持灵活的服务模式**。系统必须在创建流程中引入“身份查重”机制，将“自然人 (Natural Person)”的创建与“业务契约 (Engagement)”的建立解耦。

## 2. 用户角色 (User Roles)

| 角色 | 核心需求 | 来源 |
| :--- | :--- | :--- |
| **SD / OC / Client HR** | 发起入职流程，建立唯一身份，录入合同与薪资信息。 | Story F1 |
| **HR** | 录入员工信息，或从 HRMS 同步员工数据。 | Story F1 |

## 3. 核心流程 (Core Flow)

流程分为三个步骤：
1.  **Context Setup**: 选择客户与服务模式 (EOR/COR/Visa)。
2.  **Data Entry**: 录入个人身份、业务与合同信息（支持草稿）。
3.  **Review & Submit**: 提交生效或进入 Onboarding 流程。

## 4. 功能需求详情

### 步骤 1: 业务场景选择 (Context Setup)

**目标**: 确定雇佣关系的归属与类型，这将决定人员在列表中的分类 (EOR/COR/Visa)。

*   **Client Selection**: 选择归属客户。
*   **Project Selection**: 选择归属项目。
*   **Service Type (Auto-locked)**:
    *   创建入口位于 People List 的特定 Tab 下，系统根据当前 Tab 自动确定 Service Type，无需手动选择。
    *   **From EOR Tab**: 自动锁定为 **EOR Employee** (创建为 Candidate 身份)。
    *   **From COR Tab**: 自动锁定为 **COR Contractor**。
    *   **From Global Visa Tab**: 自动锁定为 **Global Visa Applicant**。

### 步骤 2: 信息录入 (Data Entry)

**目标**: 收集入职所需的核心数据。支持 **Save as Draft**。

根据 **Service Type** 的不同，录入的字段有所差异。

#### 2.1 基础信息 (Basic Info)
*(Common for all types)*
*   **Identity Fields**:
    *   `First Name` & `Last Name` (Required)
    *   `Full Name` (Required): 根据 First Name 和 Last Name 自动生成，也可手动输入。
    *   `Personal Email` (Required): 用于唯一性校验。
    *   `Nationality` (Required)
*   `Gender`, `Date of Birth`, `Phone Number`, `Residence Address`.
*   **Identity Records** (Passport/ID): 对于 Global Visa Applicant 必填，其他可选。

#### 2.2 雇佣/业务信息 (Engagement Details)

*   **For EOR Employee**:
    *   `Job Title`, `Start Date`, `Employment Type`, `Probation`, `Notice Period`.
    *   `Category`: **LOCAL** / **EXPAT** (必选).
    *   `Department`, `Cost Center`.

*   **For Global Visa Applicant**:
    *   `Target Country` (申请国家).
    *   `Visa Type` (Optional at creation, can be added later).

#### 2.3 合同信息 (Contract Info)
*   *Required for EOR & COR*
*   支持添加多条合同记录 (Multiple Records)。
*   **For EOR Employee**:
    *   `Contract Nature`: 合同性质。
    *   `Contract Type`: 合同类型。
    *   `Contract Date Start`: 合同开始日期。
    *   `End Date`: 结束日期 (仅针对 Fixed-term Agreements)。
    *   `Contract Attachment`: 合同附件。
*   **For COR Contractor**:
    *   `Contract Start Date`: 合同开始日期。
    *   `Contract End Date`: 合同结束日期。
    *   `BIPO Payment Date`: 付款日期。
    *   `Fee Currency`: 费用币种。
    *   `Contractor Fee`: 承包费用。
    *   `Independent Contractor Agreement`: 独立承包协议附件。

#### 2.4 薪酬福利 (Compensation)
*   *Required for EOR*
*   **Fields**:
    *   `Effective Date` (Required): 生效日期 (Date).
    *   `Payment Method` (Optional): 支付方式 (PaymentMethod).
    *   `Pay Mode` (Required): 支付模式 (Select).
    *   `Pay Type` (Required): 薪资类型 (Select).
    *   `Salary Currency` (Required): 薪资币种 (Currency).
    *   `Monthly Gross Salary` (Required): 月薪总额 (Number).
    *   `Commission/Bonus` (Optional): 佣金/奖金 (Number).
    *   `Other Allowances` (Optional): 其他津贴 (Number).

#### 2.5 银行信息 (Bank Information)
*   *Required for COR Contractor*
*   **Fields**:
    *   `Name`: 银行信息名称 (e.g. Primary Account).
    *   `Bank Country/Region`: 银行所属国家/地区.
    *   `Bank Name`: 银行名称.
    *   `Account Holder Name`: 开户人姓名.
    *   `Account Type`: 账户类型 (Checking/Savings).
    *   `Recipient Type`: 收款人类型 (Individual/Business).
    *   `Account Number`: 银行账号.
    *   `IBAN Account`: IBAN (if applicable).
    *   `Swift Code`: SWIFT/BIC Code.
    *   `Remittance Information`: 汇款信息 (Name & digital bank number).
    *   `Currency`: 账户币种.
    *   `Bank Branch Name`: 分行名称.
    *   `Bank Branch Address`: 分行地址.
    *   `Bank Details Copy Attachment`: 银行证明文件附件.

#### 2.6 签证信息 (Work Visa Information)
*   *Applicable for EOR & Global Visa*
*   支持添加多条签证记录 (Multiple Records)。
*   **Fields**:
    *   `Identity Type` (Required): 证件类型.
    *   `Identity No` (Required): 证件号码.
    *   `Issuing Country/Region` (Optional): 签发国家/地区.
    *   `Issue Date` (Required): 签发日期.
    *   `Expire Date` (Required): 到期日期.
    *   `Work Visa Attachment` (Required): 签证附件.

### 步骤 3: 预览与提交 (Review & Submit)

*   **Validation**: 检查必填项与逻辑错误（如入职日期早于今日的警告）。
*   **Submit Actions**:
    *   **Save Draft**: 保存草稿，不触发后续流程。
    *   **Save**: 创建记录，状态变更为 `Created` (EOR) / `Pre-Service` (COR) / `Active` (Visa)。
    *   **Save & Submit Request**: 创建记录并发起入职/服务请求，状态流转至下一阶段。

## 5. 数据模型设计 (Data Model Concept)

*   **Natural Person**:
    *   `UUID`, `Name`, `Personal Email`, `DOB`, `Global ID`.
*   **Engagement**:
    *   `Engagement ID`, `Person UUID` (FK), `Client ID`, `Project ID`, `Service Type`, `Status`.

## 6. 异常处理

*   **查重冲突**: 若 Email 已存在但用户坚持创建新身份，系统应记录 Warning 日志，或要求 Admin 审批。
*   **数据缺失**: 允许在必填项缺失的情况下保存为 Draft，但禁止 Submit。

## 7. 状态机与生命周期 (State Machine)

根据不同的 **Service Type**，状态流转逻辑有所不同：

### 7.1 EOR Employee Lifecycle

包含 **候选人 (Candidate)** 与 **员工 (Employee)** 两个阶段。

*   **状态定义**:
    *   `Draft`: 草稿，未生成正式 Engagement ID。
    *   `Created`: 已创建，数据校验通过，未发起入职。
    *   `Onboarding`: 入职中，已发起 Onboarding Request。
    *   `Withdrawn`: 取消入职（终止于候选人阶段）。
    *   `Active`: 在职（入职成功，转为员工状态）。
    *   `Inactive`: 离职/非活动状态。

*   **流转逻辑**:
    ```mermaid
    stateDiagram-v2
        [*] --> Draft
        Draft --> Created: Save
        Created --> Onboarding: Submit Request
        Onboarding --> Active: Complete Onboarding
        Active --> Inactive: Terminate/Offboard

        Created --> Withdrawn: Cancel
        Onboarding --> Withdrawn: Cancel
    ```

### 7.2 COR Contractor Lifecycle

*   **状态定义**:
    *   `Pre-Service`: 待服务。初始状态，或已发起服务请求但未完成/未到期。
    *   `In Service`: 服务中。服务请求流程完成（自动）或手动激活。
    *   `Terminated`: 已终止服务。

*   **流转逻辑**:
    ```mermaid
    stateDiagram-v2
        [*] --> PreService: Create / Save
        
        state PreService {
            [*] --> Created
            Created --> RequestSubmitted: Submit Request
            RequestSubmitted --> [*]: Process Complete
        }

        PreService --> InService: Auto (Process Complete) / Manual Activate
        InService --> Terminated: Terminate
        Terminated --> InService: Reactivate
    ```
    *   **注**: `Submit Request` 操作不会改变 `Pre-Service` 的主状态，仅触发后台流程。

### 7.3 Global Visa Lifecycle

*   **状态定义**:
    *   `Active`: 活跃。创建即活跃，或已恢复活跃。
    *   `Inactive`: 非活跃。手动失效。

*   **流转逻辑**:
    ```mermaid
    stateDiagram-v2
        [*] --> Active: Create / Save / Submit Request
        
        Active --> Inactive: Deactivate
        Inactive --> Active: Reactivate
    ```
    *   **注**: `Submit Request` 操作不会改变 `Active` 状态。
