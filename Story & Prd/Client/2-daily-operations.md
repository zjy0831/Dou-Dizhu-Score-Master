# 日常运营与支持 (Daily Operations & Support)

## 客户运营概览 (Client Operational Overview)

1. 作为 Project Manager/SD/OC，我希望在查看客户详情时，首先看到该客户的**关键运营指标与待办事项**（Key Metrics & Pending Tasks），例如本月入离职人数、待处理的业务请求（如合同变更、薪资变更、离职申请、薪酬审核）、即将到期的合规与服务提醒（如签证到期、合同续签），以便快速掌握客户的运营健康度并优先处理紧急事务，而不是直接面对枯燥的配置表单。

## 统一资源视图 (Unified Resource View)

1. 作为 Project Manager/SD/OC，我希望在客户视图下聚合查看其关联的所有**业务资源**（包括人员 People、项目 Projects、单据 Invoices/Requests），而无需跳转到各个独立模块去重复搜索和过滤，从而实现“以客户为中心”的一站式管理。

## 高级检索与合规导出 (Advanced Search & Compliance Export)

1. 作为 SD/OC/Project Manager，我希望通过国家/地区、合同状态等多维度条件组合检索客户，并支持将检索结果导出为满足合规审计要求（如加密、脱敏或包含特定字段）的文件，以便于快速进行区域性业务盘点、服务分类统计或响应内外部的审计数据需求，无需依赖技术人员跑 SQL。

## 全球运营战略洞察 (Global Strategic Insight)

1. 作为 Project Manager Leader/SD/OC Leader/Country Head/CEO，我希望聚合查看跨客户维度的**核心宏观指标**（包括客户流失率/增长率、NPS 满意度趋势、各服务线 Revenue/Logo 占比、区域分布热力图），以便于从宏观视角洞察业务健康度，识别高增长或高风险区域，并据此制定资源投入与市场拓展的战略决策。

## 业务流程图

```mermaid
graph TD
    %% 1. 宏观决策 (Leader View)
    subgraph StrategicPhase [1. 宏观决策]
        direction TB
        Leader((Leader/CEO)) --> ViewGlobalInsight[查看全球战略洞察]

        ViewGlobalInsight --> CheckTrend[分析增长/流失趋势]
        ViewGlobalInsight --> CheckMix["分析服务占比 (EOR vs GPO)"]
        ViewGlobalInsight --> CheckSat["监控满意度 (NPS)"]

        CheckTrend -- "发现异常区域" --> FilterRegion["下钻至特定 Country"]
    end

    %% 2. 微观执行 (Ops View)
    subgraph OpsPhase [2. 微观执行]
        direction TB
        FilterRegion --> SearchClient[检索该区域客户]

        OpsUser((SD / OC)) --> SearchClient
        SearchClient --> ViewList[查看客户列表]
        SearchClient --> ExportData[导出合规报表]

        ViewList --> EnterDetail[进入客户详情页]
    end

    %% 3. 单点洞察
    subgraph InsightPhase ["3. 单点洞察 (Client Detail)"]
        direction TB
        EnterDetail --> ViewMetrics[查看运营指标]
        EnterDetail --> CheckPending[查看待办/风险]

        CheckPending -- "EOR (合同/薪资变更)" --> HandleTask[处理业务请求]
        CheckPending -- "GPO (薪酬审核)" --> HandleTask
    end

    %% 数据流
    System[(数据仓库)] -.->|"聚合宏观指标"| ViewGlobalInsight
    System -.->|"实时查询"| EnterDetail
```
