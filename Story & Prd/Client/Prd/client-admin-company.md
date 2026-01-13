# Client Admin - Company Menu PRD

## 1. 概述 (Overview)
专为 **Client Admin** (客户管理员) 角色设计的 Company 菜单，旨在提供客户本公司的全貌视图。该模块包含公司基本信息概览、关键业务统计数据以及联系人管理功能。

## 2. 功能模块 (Feature Modules)
页面主要包含以下三个核心区域：
1.  **Company Profile (公司档案)**
2.  **Statistics Overview (统计概览)**
3.  **Contact Management (联系人管理)**

---

## 3. 详细需求 (Detailed Requirements)

### 3.1 Company Profile (公司档案)
**目标**：展示客户公司的核心身份信息、法律实体及安全配置。

**内容需求**：
*   **Header Info (头部信息)**:
    *   **Logo**: 公司 Logo 展示。
    *   **Company Name (公司全称)**: 公司的法定注册名称。
    *   **Client Code (客户代码)**: 平台分配的唯一客户标识符。
    *   **Status (账户状态)**: 显示当前账户状态 (如 Active, Inactive, Onhold)。

*   **Tabs / Sections (内容板块)**:
    *   **Basic Info (基本信息)**:
        *   **Industry (所属行业)**: 公司所属的行业分类。
        *   **Service Type (服务类型)**: 客户提供的服务类型 (如 EOR, GPO 等)。
        *   **Company Code (for Sign in) (公司登录代码)**: 客户在 Butter HR 平台登录时使用的唯一代码。
        *   **Address (地址信息)**: 注册地址或主要办公地址。
        
    
    *   **Entities (法律实体)**:
        *   展示与此客户关联的所有法律实体列表。
        *   **字段**: Entity Name (实体名称), Country (国家/地区), Registration No. (注册号), Status (状态), Incorporation Date (成立日期)。
        *   **操作**: 查看实体详情 (View Details)。

    *   **Security Settings (安全设置)**:
        *   **SSO Configuration**: 
            *   Open SSO (开启状态)。
            *   Platform (平台: AAD, Okta 等)。
            *   Protocol (协议: OIDC, SAML)。
            *   Status (配置状态)。
        *   **2FA Configuration**:
            *   Open 2FA (开启状态): 是否强制全员开启双重认证。
        *   **操作**: 仅查看 (View Only) 或 申请修改 (Request Change)。

### 3.2 Statistics Overview (统计概览)
**目标**：让 Client Admin 快速了解与平台交互的关键指标，掌握业务健康度。

**内容需求**：
*   **Headcount (总人数)**: 当前在职员工总数 (可按国家/地区展示简要分布)。
*   **Active Projects (活跃项目)**: 当前正在进行的服务项目数量 (如 EOR, Payroll 等)。
*   **Total Spend (本月预估支出)**: 本月产生的服务费用概览或上月账单金额。
*   **Pending Requests (待处理请求)**: 需要 Client Admin 审批或关注的业务请求数量 (如入职审批、离职确认等)。
*   **Compliance Score (合规分数)**: (可选) 基于平台数据的整体合规健康度评分。

### 3.3 Contact Management (联系人管理)
**目标**：维护客户侧的联系人列表，确保 Butter HR 服务团队能联系到正确的人员。

**功能需求**：
*   **Contact List (联系人列表)**: 以列表形式展示现有联系人。
    *   **字段**: Name (姓名), Role/Title (职位), Email (邮箱), Phone (电话), Type (类型：如 Primary Contact, Billing Contact, HR Contact)。
*   **Add Contact (添加联系人)**: 允许 Client Admin 新增联系人，填写相关信息并指定联系人类型。
*   **Edit Contact (编辑联系人)**: 允许修改现有联系人的信息 (如更新电话号码或职位)。
*   **Delete Contact (删除联系人)**: 允许移除不再负责相关业务的联系人。
*   **Set Primary (设为主要联系人)**: 标记某位联系人为主要对接人 (Primary Contact)。

## 4. 交互与权限 (Interaction & Permissions)
*   **Read-Only vs Edit**:
    *   **Company Profile**: 公司基本信息 (如名称、税号) 通常由 Butter HR 运营团队维护，Client Admin 仅拥有**查看**权限或**发起修改申请 (Request Change)** 的权限，不可直接修改核心法律实体信息。
    *   **Contact Management**: 联系人信息完全开放给 Client Admin 进行**增删改查**。
*   **Visibility**: 
    *   该完整菜单仅 **Client Admin** 角色可见。
    *   其他角色 (如 Client HR) 可能仅可见 Company Profile 部分，不可见或不可操作 Contact Management。
