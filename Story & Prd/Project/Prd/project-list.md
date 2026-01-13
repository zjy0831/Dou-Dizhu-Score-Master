# F4 项目列表页 (Project List)

本文档定义了项目列表页（Project List Page）的功能需求。该页面是 BIPO 内部员工（PM/SD/OC）及客户 HR 管理项目资产的主要入口，提供项目的查询、筛选、状态概览及快捷操作入口。

---

## 1. 核心价值

*   **全局概览**：提供跨 Client、跨 Service Type 的项目全景视图，支持快速定位特定项目。
*   **状态监控**：直观展示项目生命周期状态（Draft, Active, Suspended 等），辅助运营人员进行异常监控。
*   **快捷入口**：连接“项目创建”与“项目详情”的枢纽，支持快速发起新项目或进入详情页进行深度管理。

---

## 2. 页面布局与功能需求

页面主要分为三大区域：**顶部操作区**、**筛选工具栏**、**数据列表区**。

### 2.1 顶部操作区 (Header Action Area)

*   **Page Title**: 显示 "Projects"。
*   **Primary Action**: **Create Project** 按钮。
    *   **交互**：点击跳转至 `Project Creation Wizard` (F5 项目创建流程)。
    *   **权限**：仅拥有创建权限的角色（如 PM, SD）可见。

### 2.2 筛选工具栏 (Filter Toolbar)

支持多维度组合筛选，帮助用户快速缩小查找范围。

| 筛选器名称 | 类型 | 选项/逻辑 | 默认值 | 备注 |
| :--- | :--- | :--- | :--- | :--- |
| **Search** | Input | 支持搜索 **Project Name**, **Project Code**, **Client Name** | Empty | 实时或回车触发搜索 |
| **Status** | Select (Multi) | Draft, Active, Suspended, Closing, Archived | Active | 默认仅显示活跃项目 |
| **Service Type** | Select (Multi) | EOR, COR, Global Visa, GPO | All | |
| **Client** | Select (Searchable) | 系统中所有 Client 列表 | All | 支持输入搜索 |
| **Country/Location** | Select | 系统中所有 Country 列表 | All | |

*   **Reset Filters**: 按钮，点击重置所有筛选条件为默认值。

### 2.3 数据列表区 (Data Table)

**列表字段定义**：

| 字段名称 | 数据来源 | 排序支持 | 备注 |
| :--- | :--- | :--- | :--- |
| **Project Code** | `projectCode` | Yes | 点击可跳转至详情页 |
| **Project Name** | `projectName` | Yes | 点击可跳转至详情页 |
| **Client** | `clientName` | Yes | |
| **Service Type** | `serviceType` | Yes | 显示图标+文字 (EOR/COR/Visa) |
| **Location** | `location` | Yes | 国家/地区旗帜 + 名称 |
| **Entity** | `entityName` | No | Provider Entity (仅 EOR/GPO 显示) |
| **People Count** | `activeHeadcount` | Yes | 当前活跃人数 |
| **Status** | `status` | Yes | 状态标签 (颜色区分) |
| **Created Date** | `createdAt` | Yes | |
| **Actions** | - | - | 见下文“操作列” |

**操作列 (Actions Column)**：

提供 "Three Dots" 更多操作菜单，根据项目当前状态动态显示可用操作。

| 操作 | 适用状态 | 交互逻辑 |
| :--- | :--- | :--- |
| **View Details** | 所有状态 | 跳转至项目详情页 |
| **Edit** | Draft | 跳转至创建向导（编辑模式） |
| **Delete** | Draft | 二次确认弹窗 -> 物理删除项目 |
| **Activate** | Draft | (快捷操作) 将状态变更为 Active |
| **Suspend** | Active | (快捷操作) 将状态变更为 Suspended |
| **Reactivate** | Suspended | (快捷操作) 将状态变更为 Active |
| **Terminate** | Active, Suspended | 跳转至详情页或弹窗，开启结项流程 (变更为 Closing) |
| **Archive** | Closing | (快捷操作) 将状态变更为 Archived (仅当结算完成) |

---

## 3. 项目状态机 (State Machine)

项目列表页不仅展示状态，更是状态流转的触发点之一。状态定义与流转逻辑需与项目详情页保持一致。

### 3.1 状态定义

*   **Draft (草稿)**: 灰色标签。项目已创建但未发布，数据不完整或未生效。
*   **Active (有效)**: 绿色标签。项目正常运行，可添加人员、发起 Request。
*   **Suspended (暂停)**: 橙色标签。项目因欠费、合同纠纷等原因暂停服务，不可新增业务。
*   **Closing (终止中)**: 红色标签。项目正在进行终止结算流程，停止新业务，处理存量业务清理。
*   **Archived (已归档)**: 黑色/深灰标签。项目生命周期结束，数据只读保留。

### 3.2 状态流转图

```mermaid
stateDiagram-v2
    [*] --> Draft: Create Project
    
    Draft --> Active: Activate
    Draft --> [*]: Delete (Physical Delete)
    
    Active --> Suspended: Suspend
    Suspended --> Active: Reactivate
    
    Active --> Closing: Terminate
    Suspended --> Closing: Terminate
    
    Closing --> Archived: Archive (After Settlement)
    
    Archived --> [*]
```

### 3.3 列表页状态交互规则

1.  **Draft 项目**：
    *   在列表中应允许直接 **Delete**。
    *   点击 **Project Name** 或 **Edit** 应进入 Wizard 模式继续编辑。
2.  **非 Draft 项目**：
    *   点击 **Project Name** 进入 **Project Detail Page** (只读/管理视图)，而非 Wizard。
    *   **Delete** 操作不可用（需保留审计痕迹），只能走 Terminate/Archive 流程。

---

## 4. 交互细节与异常处理

### 4.1 空状态 (Empty State)
*   若无任何项目数据，显示引导页：“No projects found. Create your first project to get started.” 并提供 **Create Project** 按钮。
*   若因筛选导致无数据，显示：“No matching projects found. Try adjusting your filters.” 并提供 **Clear Filters** 链接。

### 4.2 分页 (Pagination)
*   默认每页展示 10/20/50 条记录。
*   支持翻页（Previous, Next, Page Numbers）。
*   显示总条数 (Total Items)。

### 4.3 加载状态 (Loading)
*   列表数据加载时，显示骨架屏 (Skeleton) 或 Loading Spinner。
*   筛选查询时，表格区域显示局部 Loading。

---

## 5. 权限说明 (Permissions)

| 角色 | 查看列表 | 创建项目 | 编辑 Draft | 删除 Draft | 变更状态 (Active/Suspend/Archive) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Super Admin** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Project Manager** | ✅ (所有) | ✅ | ✅ | ✅ | ✅ |
| **Service Delivery** | ✅ (负责的项目) | ❌ | ❌ | ❌ | ❌ |
| **Client HR** | ✅ (本公司项目) | ❌ | ❌ | ❌ | ❌ |

---

## 6. 关联文档

*   [F5 项目创建流程](./project-creation.md)
*   [F6 项目详情与资源聚合](./project-detail.md)
