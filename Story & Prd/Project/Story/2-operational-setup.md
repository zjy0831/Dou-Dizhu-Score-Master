# F2 运营规则设置 (Operational Setup)

## 自动化作业日历

1. 作为 Project Manager/SD/OC，我希望在项目维度配置发薪周期规则，由系统自动生成未来的作业日历（如截数日、发薪日），以便于系统能主动驱动交付节奏并提醒干系人关键节点。

## 策略驱动服务范围

1. 作为 Project Manager/SD/OC，我希望在项目维度配置特定的业务规则和政策（例如：允许的津贴类型、合规偏好），以便于系统在日常业务中自动过滤可用选项，确保服务请求符合合同。

## 业务提醒规则

1. 作为 Project Manager/SD/OC，我希望在项目维度配置**特有的**业务提醒规则（例如：Visa Renew、Contract Renew 提醒逻辑），以满足项目级的个性化 SLA 监控需求，将被动查询转变为精准的主动预警。

## 业务流程图

```mermaid
graph TD
    %% 1. 规则配置
    subgraph ConfigPhase [1. 规则配置]
        direction TB
        PM((Project Manager/SD / OC)) --> SetCycle[配置发薪周期规则]
        PM --> SetPolicy[配置服务范围策略]
        PM --> SetAlert[配置业务提醒规则]
    end

    %% 2. 引擎执行
    subgraph EnginePhase [2. 规则引擎执行]
        direction TB
        SetCycle --> GenCalendar[自动生成作业日历]
        SetPolicy --> FilterOption[过滤前端服务选项]
        SetAlert --> MonitorEvent[监控业务事件]
    end

    %% 3. 业务影响
    subgraph ImpactPhase [3. 业务影响]
        direction TB
        GenCalendar --> DriveDelivery[驱动交付节奏]
        FilterOption --> Compliance[确保服务合规]
        MonitorEvent --> TriggerAlert[触发主动预警]
    end
```
