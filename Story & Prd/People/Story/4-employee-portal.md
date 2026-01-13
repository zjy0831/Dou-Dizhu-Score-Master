# F4 员工门户与自助服务 (Employee Portal & Self-Service)

## 资料自主维护

1. 作为 Candidate/Employee (EOR)/Employee (GPO)/Contractor/Visa Applicant，我希望能够**随时更新**自己的基本信息（如地址、银行卡、紧急联系人），这样既能确保我的资料实时准确，也能让 HR 不用再帮我手动录入。

## 业务与合规文件自助查询

1. 作为 Employee (EOR)/Employee (GPO)/Contractor/Visa Applicant，我希望在自助门户中**查阅并下载**与我相关的业务及合规文件（如工资单、发票、签证、劳动合同），以便我能清楚地掌握自己的收入明细和服务状态，**无需联系 HR**。

## 任务驱动门户

1. 作为 Candidate/Employee (EOR)/Employee (GPO)/Contractor/Visa Applicant，我希望进入门户后就能看到**清晰的任务引导和待办事项**（如入职资料提交、文件签署），通过引导快速完成动作，缩短我正式入职的时间。

## 业务流程图

```mermaid
graph TD
    %% 1. 进入门户
    subgraph AccessPhase [1. 进入门户]
        direction TB
        Emp((员工/候选人)) --> LoginPortal[登录自助门户]
        LoginPortal --> ViewDashboard[查看个人首页与待办]
    end

    %% 2. 处理待办任务
    subgraph TaskPhase [2. 处理待办任务]
        direction TB
        ViewDashboard --> CheckTask{有待办任务?}
        
        CheckTask -- "是 (如入职/签署)" --> ExecTask[执行任务引导]
        ExecTask --> UploadInfo[上传资料/签署文件]
        UploadInfo --> SubmitHR[提交 HR 审核]
    end

    %% 3. 自助维护与查询
    subgraph SelfPhase [3. 自助服务]
        direction TB
        ViewDashboard --> SelectService{选择服务}
        
        SelectService -- "修改资料" --> EditProfile[编辑个人档案]
        EditProfile --> UpdateBank[更新银行卡/地址]
        
        SelectService -- "查阅文件" --> QueryDoc[查阅业务/合规文件]
        QueryDoc --> DownloadFile["查看/下载 (工资单/合同/签证)"]
    end
```
