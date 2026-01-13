# Request Sitemap & Menu Structure

## 1. Client Portal（客户门户）

**面向用户**: HR, HR Leader

### 1.1 Role: HR

- **Dashboard（工作台）**
  - **Tasks & To-Dos**: 查看待处理 Request 待办、关键节点提醒。
  - **People Status**: 查看人员维度 Request 进度与状态。
- **Todo（待办中心）**
  - **My To-Dos**: 处理被分配给我的 Request 待办（含剩余时间）。
  - **Inline Action**: 在待办内直接完成 Request 相关动作。
- **My Requests（我的服务请求中心）**
  - **People Requests List**: 我参与的人事类 Request 列表、状态与可执行操作入口。
  - **Finance Requests List**: 我参与的费用/发薪类 Request 列表、状态与可执行操作入口。
  - **New Request（发起需求）**: 自助发起人（入/离职）、钱（薪资/报销）、事（咨询）等 Request。
    - **EOR Onboarding**: 发起入职流程（含 Candidate 信息收集/补全）。
    - **EOR Offboarding**: 发起离职请求（离职时间、原因）。
    - **EOR PSC**: 发起员工信息修改请求。
    - **EOR Contract Renewal**: 发起/提交续签合同请求（可含信息变更）。
    - **EOR Visa Renewal**: 发起/提交签证续签请求。
    - **EOR Payroll**: 提交薪资发放请求（指定时间/金额，补全信息）。
  - **Bulk Create（批量发起）**: 模板/上传批量创建 Request（如批量入职）。
  - **Request Process（处理/交接）**: 对 Request 进行处理与交接流转。
- **Team Requests（团队服务请求中心）**
  - **People Requests List**: 团队人事类 Request 的状态、预计完成时间与领取入口。
  - **Finance Requests List**: 团队费用/发薪类 Request 的状态与领取入口。

### 1.2 Role: HR Leader

- **Approval Center（审批中心）**
  - **Request Approval（需求审批）**: 接收审批待办与提醒；查看上下文并批准/拒绝/退回。
- **Todo（待办中心）**
  - **My Approvals**: 在待办中集中处理审批事项（支持批量）。
- **Team Requests（团队服务请求中心）**
  - **People Requests List**: 查看团队人事类 Request；替换 HR/调整负责人入口。
  - **Finance Requests List**: 查看团队费用/发薪类 Request；替换 HR/调整负责人入口。
- **Request Rules & Delegation（需求规则与代理）**
  - **Automation Rules**: 配置按时间节点/周期自动创建 Request 的规则。
  - **Approval Rules**: 配置审批触发规则（如敏感岗位、大额费用）。
  - **Timeout & Proxy**: 超时提醒与缺席转交机制，避免审批阻塞。
---

## 2. Service Portal（服务门户）

**面向用户**: SD, OC, SD/OC Leader

### 2.1 Role: SD / OC

- **My Requests（我的服务请求中心）**
  - **People Requests List**: 我参与的人事类 Request 列表与处理入口。
  - **Finance Requests List**: 我参与的费用/发薪类 Request 列表与处理入口。
  - **New Request（发起需求）**: 发起人/钱/事相关 Request（同 Client 侧类型）。
  - **Bulk Create（批量发起）**: 模板/上传批量创建 Request。
  - **Requests Operations（处理服务请求）**: 处理、交接、推进 Request。
- **Team Requests（团队服务请求中心）**
  - **People Requests List**: 团队人事类 Request 状态、预计完成时间与领取入口。
  - **Finance Requests List**: 团队费用/发薪类 Request 状态与领取入口。
- **Flow（流程与任务执行）**
  - **Task Execution**: 审核材料/确认信息、记录实际执行者。
  - **Progress Tracking**: 进度追踪、阻塞点与超时提醒；必要时调整执行者。
  - **Issue Marking**: 问题标注与闭环管理。
- **Request Dispatch & Monitoring（派单与监控）**
  - **Manual Assignment**: 在 Team Requests 中分配/重分配任务（含交接场景）。
  - **SLA Risk Alerts**: 接收即将超时的 Request 预警并干预。

### 2.2 Role: SD / OC Leader

- **Team Requests（团队服务请求中心）**
  - **People Requests List**: 团队人事类 Request 指派 SD/调整负责人入口。
  - **Finance Requests List**: 团队费用/发薪类 Request 指派 SD/调整负责人入口。
  - **Progress Monitoring**: 监控整体进度与里程碑。
- **Request Dispatch & Monitoring（派单与监控）**
  - **Auto Assignment Rules**: 配置自动派单规则（地区/客户/技能组）。
  - **Manual Assignment**: 手动分配与调度（负载不均、成员离职交接）。
  - **Team Task View**: 以“人 / 钱”双维度监控任务进度与里程碑。
  - **Offboarding Handover**: 成员离职时重新分配相关 Request。
- **Request Rules & Delegation（服务请求规则与代理）**
  - **Automation Rules**: 配置按时间节点/周期自动创建 Request 的规则。
  - **Timeout & Proxy**: 超时提醒与缺席转交机制。
  - **Dispatch Rule**: 配置自动派单规则。



## 4. Talent Portal（人才门户）

**面向用户**: Employee (EOR/GPO), Contractor, Candidate, Visa Applicant
- 需要能够在门户中查看和管理自己的个人信息内容。


