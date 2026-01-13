# 角色功能清单 (Role Feature List)

本文档基于 `/prd/user-segments.md` 的角色定义，总结了各角色在 **Global People (全球人才管理)** 体系中的功能需求。

## 0. 系统自动化 (System Automation)

以下功能由系统自动执行，不依赖人工操作：

1.  **身份检查 (Identity Check)**：创建自然人时自动检查是否存在，避免重复建档。
2.  **任务与风险扫描 (Scan)**：自动扫描待办任务、过期风险（签证/合同）及隐私风险。
3.  **数据脱敏 (Data Masking)**：员工离职后根据法律要求自动脱敏或清理敏感个人数据。
4.  **操作审计 (Audit Logging)**：自动记录所有档案修改操作及变更人。

---

## 1. Service / Admin Side (服务与管理端)

### 1.1 SD / OC (Service Delivery / Operation Center)

1.  **唯一身份建立 (Identity Creation)**：建立唯一人员身份，确保跨国调动或离职重聘时数据唯一。
2.  **服务模式转换 (Mode Conversion)**：在不同服务模式（EOR/GPO/Contractor）间灵活转换，保留完整职业历史。
3.  **档案草稿 (Draft Profile)**：快速建立人员档案草稿，后续补全信息。
4.  **第三方同步 (3rd Party Sync)**：从第三方平台（如 ATS, CRM）快速同步人员信息。
5.  **跨域名册查看 (Global Roster)**：跨客户、跨地域查看所有员工的分布与状态。
6.  **全景档案查看 (360 Profile)**：查看职业生涯时间轴、关联业务记录及合规文件。
7.  **业务发起 (Direct Actions)**：在档案页直接发起调薪、离职、续签等业务操作。
8.  **变更历史查看 (History View)**：查看人员档案关键信息的变更历史和操作人。
9.  **待办管理 (To-Do Mgmt)**：查看并处理负责员工的待办事项（如催办任务）。
10. **风险预警 (Risk Alerts)**：接收签证、合同到期预警，及时办理续签。

### 1.2 SD / OC Leader & Project Manager Leader

1.  **运营盘点 (Ops Assessment)**：盘点所有客户下员工的状态和风险，合理安排团队工作量。
2.  **合规报表 (Compliance Report)**：查看全球合规数据与风险报表。

### 1.3 Project Manager

1.  **唯一身份建立 (Identity Creation)**：建立唯一人员身份，确保核心数据唯一。
2.  **档案草稿 (Draft Profile)**：快速建立人员档案草稿。
3.  **第三方同步 (3rd Party Sync)**：从第三方平台同步人员信息。

### 1.4 BIPO Internal Auditor

1.  **变更审计 (Change Audit)**：查看人员档案关键信息的变更历史和操作人。
2.  **数据合规 (Data Compliance)**：依赖系统自动对离职员工数据进行脱敏或清理，满足审计要求。

---

## 2. Client Side (客户侧)

### 2.1 HR (Human Resources)

1.  **档案草稿 (Draft Profile)**：快速建立人员档案草稿。
2.  **第三方同步 (3rd Party Sync)**：从第三方平台同步人员信息。
3.  **全景档案查看 (360 Profile)**：查看职业生涯时间轴、关联业务记录及合规文件。
4.  **业务发起 (Direct Actions)**：在档案页直接发起调薪、离职、续签等业务操作。
5.  **变更历史查看 (History View)**：查看人员档案关键信息的变更历史和操作人。
6.  **待办管理 (To-Do Mgmt)**：查看并处理负责员工的待办事项。
7.  **关键指标查看 (Key Metrics)**：查看全球员工分布、SLA 达成率等运营指标。
8.  **风险预警 (Risk Alerts)**：接收签证、合同到期预警。

### 2.2 HR Leader

1.  **全球名册 (Global Roster)**：按地区、服务模式筛选查看全球各分公司、各项目的全员名册。
2.  **关键指标查看 (Key Metrics)**：查看全球员工分布、用工成本与风险指标。

### 2.3 Candidate

1.  **资料维护 (Profile Update)**：随时更新基本信息（地址、银行卡等）。
2.  **任务引导 (Task Guide)**：根据任务引导完成入职资料提交与签署。

### 2.4 Employee (EOR)

1.  **资料维护 (Profile Update)**：随时更新基本信息。
2.  **自助查询 (Self-Service)**：查阅并下载业务及合规文件（工资单、合同、签证）。
3.  **任务引导 (Task Guide)**：查看并执行待办任务。

### 2.5 Employee (GPO)

1.  **资料维护 (Profile Update)**：随时更新基本信息。
2.  **自助查询 (Self-Service)**：查阅并下载业务及合规文件。
3.  **任务引导 (Task Guide)**：查看并执行待办任务。

### 2.6 Contractor

1.  **资料维护 (Profile Update)**：随时更新基本信息。
2.  **自助查询 (Self-Service)**：查阅并下载业务及合规文件。
3.  **任务引导 (Task Guide)**：查看并执行待办任务。

### 2.7 Visa Applicant

1.  **资料维护 (Profile Update)**：随时更新基本信息。
2.  **自助查询 (Self-Service)**：查阅并下载业务及合规文件（签证文件）。
3.  **任务引导 (Task Guide)**：查看并执行待办任务（提交签证材料）。
