# 客户详情页 PRD (Client Detail Page PRD)

## 1. 概述
客户详情页提供了客户信息、实体、联系人、项目、员工和合规状态的综合视图。本文档概述了 7 个标签页布局的需求。

## 2. 导航结构
页面将分为以下标签页：
1.  **Client Info (客户信息)**
2.  **Security (安全)**
3.  **Entity (实体)**
4.  **Client Contact (客户联系人)**
5.  **Projects (项目)**
6.  **People (人员)**
7.  **Risk & Compliance (风险与合规)**

---

## 3. 标签页详情

### 3.1 Client Info (客户信息)
**目标：** 展示客户公司的基本信息。

**内容需求：**
*   **基本信息 (Basic Info)：**
    *   **Full Name (全称)**: 客户公司的法定全称 (例如 `Acme Corporation Ltd.`)。
    *   **Display Name (显示名称/别名)**: 平台内使用的简短名称 (例如 `Acme Corp`)。
    *   **Client Code (客户代码)**: 唯一标识符 (例如 `ACME`)。
    *   **Logo URL**: 客户 Logo 的链接。
    *   **Company Location (公司所在地)**: Region / Country。
    *   **Service Type (服务类型)**: EOR, Payroll, Contractor 等。
*   **其他详情 (保留)：**
    *   注册号 / 税号
    *   账户状态 (Active/活跃, Inactive/非活跃, Onhold/暂停)
    *   客户经理 (内部 Butter HR 负责人)
    *   服务协议开始/结束日期
    *   服务等级协议 (SLA) 层级
*   **操作：**
    *   编辑客户信息

### 3.2 Security (安全)
**目标：** 查看和管理客户的安全配置 (SSO 和 2FA)。

**内容需求：**

#### 3.2.1 SSO (Single Sign On) Configuration
*   **Open SSO (开启 SSO)**: 状态 (开启/关闭)。
*   **SSO Platform (SSO 平台)**: `AAD`, `Okta`, `Google` 等。
*   **SSO Protocols (SSO 协议)**: `OIDC`, `SAML`。
*   **Client Contact Email Address (客户联系邮箱)**: 用于接收有关 SSO 的技术通知。
*   **issuer_uri (发行者 URI)**: 身份提供商的 URI。
*   **client_id (客户端 ID)**: 应用程序唯一标识符。
*   **client_secret (客户端密钥)**: 隐藏显示，支持切换可见性。
*   **Expiration Date (过期日期)**: 密钥或证书的过期日期。
*   **Status (状态)**: SSO 配置状态 (Inactive, Active)。
*   **操作**: 编辑 SSO 配置。

#### 3.2.2 2FA (Two-Factor Authentication) Configuration
*   **Open 2FA (开启 2FA)**: 状态 (开启/关闭)。强制与此客户关联的所有用户使用 2FA。
*   **操作**: 切换 2FA 开启/关闭状态。

### 3.3 Entity (实体)
**目标：** 管理和查看与此客户关联的法律实体。

**内容需求：**
*   **列表视图：** 展示实体的表格。
    *   列：实体名称、国家/地区、注册号、状态 (Active/Inactive)、成立日期。
*   **操作：**
    *   添加新实体
    *   点击行查看实体详情（抽屉或单独页面）。

### 3.4 Client Contact (客户联系人)
**目标：** 管理与平台或 Butter HR 团队互动的客户方关键人员。

**内容需求：**
*   **关键需求：** 必须包含 **Client Admin (客户管理员)** 角色。
*   **列表视图：** 展示联系人的表格。
    *   列：姓名、职位、邮箱、电话、角色 (如 Client Admin, Billing Contact, HR Manager)、状态 (Active/Inactive)。
*   **操作：**
    *   添加联系人
    *   编辑联系人
    *   重置密码 (如果他们有平台访问权限)
    *   分配角色 (切换管理员权限)

### 3.5 Projects (项目)
**目标：** 展示与此客户关联的所有项目 (业务约定)。

**内容需求：**
*   **列表视图：** 展示项目的表格。
    *   列：项目名称、项目代码、开始日期、结束日期、状态 (Active, Completed, Cancelled)、项目经理 (客户方或内部)。
*   **操作：**
    *   创建新项目
    *   点击查看项目仪表盘/详情。

### 3.6 People (人员)
**目标：** 展示在此客户项目下工作的所有人员（员工、承包商等）。

**内容需求：**
*   **筛选/搜索：** 按姓名搜索，按项目、状态或雇佣类型 (EOR, Contractor) 筛选。
*   **列表视图：** 展示人员的表格。
    *   列：姓名、角色/职位、项目分配、雇佣类型、状态 (Onboarding, Active, Offboarding)、地点、入职日期。
*   **操作：**
    *   查看人员档案
    *   导出列表
    *   (可选) 快速添加人员到客户

### 3.7 Risk & Compliance (风险与合规)
**目标：** 监控客户的合规健康状况和风险因素。

**内容需求：**
*   **仪表盘/摘要：**
    *   整体风险评分 (Low, Medium, High)。
    *   合规率 (%)。
*   **预警区域：**
    *   活跃预警列表 (如：未付发票、即将到期的合同、缺失文件)。
*   **文档状态：**
    *   关键客户级文档的状态 (MSA, NDA, DPA)。
*   **审计日志：**
    *   与客户账户相关的近期关键活动或变更。

---

## 4. UI/UX 考虑
*   **页头：** 固定页头，展示客户名称、Logo 和状态徽章，在所有标签页可见。
*   **响应式设计：** 标签页应可滚动，或在小屏幕上折叠进 "更多" 下拉菜单。
*   **加载状态：** 标签页内容切换时的骨架屏加载。
