# 风控与合规审计 (Risk & Compliance Audit)

## 企业级安全配置

1. 作为 Project Manager/SD/OC，我希望为客户配置 **SSO (单点登录)** 对接参数，并控制是否强制开启 **2FA (双因子认证)**，以便满足大客户对数据访问的高安全性要求，对齐其企业 IT 安全策略。

## 法律协议与文件合规

1. 作为 Project Manager/SD/OC，我希望为客户绑定 **主服务协议 (MSA)** 并设置有效期，以便系统持续监控合作关系的法律有效性。
2. 作为 BIPO Internal Auditor，我希望在客户视图中集中查看其所有的 **合规文件**（如营业执照、合同副本）及其到期情况，以便高效完成内部审计工作。

## 风险控制与应急响应

1. 作为 Project Manager/SD/OC，我希望在客户发生严重违约或识别到合规风险时，能手动 **“停用 (Suspend)”** 其服务权限，以立即阻断潜在的业务风险。
2. 作为 HR/Client Administrator，我希望在服务被停用后，能立即收到 **停用通知**，以便及时知晓原因并安排后续整改事宜。

## 业务流程图

```mermaid
graph TD
    %% 1. 合规配置阶段
    subgraph ConfigPhase [1. 安全与合规配置]
        direction TB
        PM((Project Manager/SD / OC)) --> ConfigSecurity["配置 SSO/2FA 安全策略"]
        PM --> BindMSA["绑定 MSA 协议 & 效期"]
        BindMSA --> UploadDocs[上传合规资质文件]
    end

    %% 2. 监控与审计阶段
    subgraph MonitorPhase [2. 监控与审计]
        direction TB
        System[(系统监视器)] -.->|"协议到期提醒"| PM
        Auditor((BIPO Internal Auditor)) --> ViewDocs[集中审查合规文件]
        ViewDocs --> CheckStatus{合规检查}

        CheckStatus -- "合规" --> Pass[通过]
        CheckStatus -- "违规/过期" --> RaiseRisk[发起风险预警]
    end

    %% 3. 风控处置阶段
    subgraph ActionPhase [3. 风险处置]
        direction TB
        RaiseRisk --> AdminDecision{需阻断业务?}

        AdminDecision -- "是" --> SuspendClient["执行手动停用 (Suspend)"]
        SuspendClient --> SystemLock[系统锁定权限]

        SystemLock --> NotifyClient[发送停用通知]
        NotifyClient --> ClientHR((HR))

        ClientHR --> Rectify[进行整改]
        Rectify --> Resume[申请恢复]
    end
```
