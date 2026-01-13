# F3 运营协同与风控 (Operations & Risk)

## 待办协同与运营治理

1. 作为 SD / OC/HR，我希望查看负责员工的**待办事项清单**（如合同签署、签证更新），如果是快超期的任务，能及时提醒我去催办，避免因为疏忽导致业务延期。
2. 作为 HR/HR Leader，我希望查看全球员工分布、SLA 达成率等**关键指标**，通过数据了解各地的用工成本和风险情况，方便做资源分配。
3. 作为 SD/OC Leader/Project Manager Leader，我希望盘点所有客户下员工的状态和风险，合理安排团队工作量，保证所有客户的服务质量都稳定。

## 预警雷达与合规防御

1. 作为 SD/OC/HR，我希望能及时收到**签证、合同到期的预警通知**，不用人工去记日子，提前把续签办了，避免非法用工的风险。
2. 作为 BIPO Internal Auditor/HR，我希望员工离职后，系统能根据当地法律（如 GDPR）**自动脱敏或清理**敏感个人数据，既满足合规审计要求，又防止数据泄露。

## 业务流程图

```mermaid
graph TD
    %% 1. 监控与提醒
    subgraph MonitorPhase [1. 监控与提醒]
        direction TB
        System[(系统)] --> ScanTodo[扫描待办任务]
        System --> ScanRisk[扫描过期风险 (签证/合同)]
        System --> ScanPrivacy["扫描隐私风险 (GDPR)"]
    end

    %% 2. 运营协同
    subgraph OpsPhase [2. 运营协同]
        direction TB
        ScanTodo --> OpsList[生成待办清单]
        ScanRisk --> RiskAlert[发送预警通知]

        OpsUser((SD / OC/HR)) --> HandleTodo[去催办]
        OpsUser --> MitigateRisk[办理续签/变更]
    end

    %% 3. 数据处理
    subgraph GovernancePhase [3. 数据处理]
        direction TB
        ScanPrivacy --> DataMask[自动脱敏/清理数据]
        DataMask --> AuditLog[生成操作日志]

        Leader((SD / OC Leader / Project Manager Leader)) --> ViewReport[查看合规报表]
    end
```
