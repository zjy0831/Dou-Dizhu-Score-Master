# 客户准入与初始化 (Client Onboarding & Initialization)

## 基础档信息与架构

1. 作为 Project Manager/SD/OC，我希望建立和维护客户的基本信息，以便作为后续业务开展的基础。
2. 作为 Project Manager/SD/OC，我希望为一个客户添加多个法律实体（Legal Entities），以支持客户在不地区的服务。

## 初始权限赋能

1. 作为 Project Manager/SD/OC，我希望为新客户创建首个客户管理员账号（Client Administratoristrator），以便客户能够自主管理其内部权限和业务。
2. 作为 Client Administratoristrator，我希望能收到账户开通的邮件通知，以便及时获取登录凭证并进入系统开始自助配置。

## 业务流程图

```mermaid
graph TD
    %% 1. 档案创建阶段
    subgraph ProfilePhase [1. 档案构建]
        direction TB
        Admin((Project Manager/SD/OC)) --> CreateClient[创建客户基础档案]
        CreateClient --> AddEntity[关联 Legal Entities]
        AddEntity --> CheckStructure{架构确认?}

        CheckStructure -- 无误 --> InitUser[进入账号初始化]
        CheckStructure -- 需修改 --> AddEntity
    end

    %% 2. 账号初始化阶段
    subgraph ProvisionPhase [2. 账号赋能]
        direction TB
        InitUser --> CreateAdmin[创建首个 Client Administrator]
        CreateAdmin --> TriggerNotify[触发开通通知]
    end

    %% 3. 客户激活阶段
    subgraph ActivationPhase [3. 客户激活]
        direction TB
        System[(系统)] --> SendEmail[发送激活邮件]
        TriggerNotify -.->|调用通知服务| System

        ClientHR((客户 HR)) --> ReceiveMail[收到开通邮件]
        ReceiveMail --> FirstLogin[首次登录]
        FirstLogin --> ResetPwd[重置/设置密码]
        ResetPwd --> AccessPortal[进入客户门户]
    end

    %% 状态流转
    CreateClient -.->|State: Draft| System
    CreateAdmin -.->|State: Onboarding| System
    AccessPortal -.->|State: Active| System
```
