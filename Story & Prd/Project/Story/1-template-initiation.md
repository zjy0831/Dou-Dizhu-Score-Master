# F1 模板治理与启动 (Template Governance & Initiation)

## 模板治理

1. 作为 Project Manager，我希望维护针对不同业务线（EOR, GPO, Contractor, Visa 等）的差异化标准模板。特别是针对 GPO 业务，允许针对不同区域或实体定义多服务器/多实例的数据连接策略，以便在项目初始化时减少手动配置成本。

## 项目启动

1. 作为 Project Manager/SD/OC，我希望通过向导快速实例化一个项目，系统自动应用模板配置，以便于项目能立即进入待配置状态，无需从零开始建设。

## 业务流程图

```mermaid
graph TD
    %% 1. 模板定义阶段
    subgraph TemplatePhase [1. 模板定义]
        direction TB
        PM_Admin((Project Manager)) --> CreateTmpl[创建服务模板]
        CreateTmpl --> ConfigRules[配置合规/工作流规则]
        ConfigRules --> PublishTmpl[发布模板]
    end
```,old_string:

    %% 2. 项目实例化阶段
    subgraph InitPhase [2. 项目实例化]
        direction TB
        PM((Project Manager/SD / OC)) --> SelectTmpl[选择服务模板]
        SelectTmpl --> Wizard[进入开通向导]
        Wizard --> AutoConfig[自动应用模板配置]
        AutoConfig --> ProjectReady["项目创建完成 (Draft)"]
    end

    %% 关联关系
    PublishTmpl -.->|供选择| SelectTmpl
```
