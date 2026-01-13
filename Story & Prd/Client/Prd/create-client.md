# 创建客户页面 PRD (Create Client Page PRD)

## 1. 概述
"创建客户" 流程是一个用于引导新客户入驻的多步骤向导。本文档概述了完整的客户创建流程，包括新增的 **"Security (安全)"** 步骤。

## 2. 工作流步骤
更新后的向导流程如下：
1.  **Basic Profile (基本资料)** (现有)
2.  **Security (安全)** (新增 - SSO 和 2FA 配置)
3.  **Legal Entities (法律实体)** (现有)
4.  **Client Admin (客户管理员)** (现有)

---

## 3. 步骤 1: Basic Profile (基本资料)
**目标：** 设置客户的核心身份信息。

**UI 布局：**
*   **章节标题：** Basic Profile

**字段与逻辑：**

| 字段名称 | 类型 | 必填 | 描述/逻辑 |
| :--- | :--- | :--- | :--- |
| **Full Name (全称)** | 输入框 (文本) | 是 | • 客户公司的法定全称 (例如 `Acme Corporation Ltd.`)。 |
| **Display Name (显示名称/别名)** | 输入框 (文本) | 是 | • 平台内使用的简短名称 (例如 `Acme Corp`)。 |
| **Client Code (客户代码)** | 输入框 (文本) | 是 | • 唯一标识符 (例如 `ACME`)。<br>• 输入时自动转换为大写。<br>• 自动生成 Logo URL: `www.butterglobe.com/{Client Code}`。 |
| **Company Location (公司所在地)** | 下拉菜单 (级联) | 是 | • **Region (区域)**: `North America`, `Europe`, `Asia Pacific` 等。<br>• **Country (国家)**: 基于所选区域加载国家列表 (例如 `Singapore`, `China`, `USA`)。<br>• 组合结果存储为 `Region / Country`。 |
| **Logo URL** | 输入框 (文本) | 否 | • 客户 Logo 的链接。<br>• 默认为根据 Client Code 自动生成的 URL，可手动修改。 |
| **Service Type (服务类型)** | 按钮组 (多选) | 是 | • 选项：`EOR`, `Payroll`, `Contractor`。<br>• 允许选择多项服务。 |

---

## 4. 步骤 2: Security Configuration (安全配置)

此步骤允许配置客户的安全协议，特别是单点登录 (SSO) 和双重认证 (2FA)。

### 4.1 SSO (Single Sign On) Configuration (单点登录配置)
**目标：** 启用并配置客户用户的 SSO 集成。

**UI 布局：**
*   **章节标题：** SSO(Single Sign On) Configuration

**字段与逻辑：**

| 字段名称 | 类型 | 必填 | 描述/逻辑 |
| :--- | :--- | :--- | :--- |
| **Open SSO (开启 SSO)** | 切换开关 | 是 | • **默认：** 关闭<br>• 控制下方字段的可见性/可编辑性。<br>• 如果 **关闭**：所有其他 SSO 字段隐藏或禁用。<br>• 如果 **开启**：下方字段变为必填。 |
| **SSO Platform (SSO 平台)** | 下拉菜单 | 是* | • 选项：`AAD` (Azure Active Directory), `Okta`, `Google` 等。<br>• *如果开启 SSO 则必填。 |
| **SSO Protocols (SSO 协议)** | 下拉菜单 | 是* | • 选项：`OIDC`, `SAML`。<br>• *如果开启 SSO 则必填。 |
| **Client Contact Email Address (客户联系邮箱)** | 输入框 (文本) | 是* | • 验证：必须是有效的邮箱格式。<br>• 用于接收有关 SSO 的技术通知。 |
| **issuer_uri (发行者 URI)** | 输入框 (URL) | 是* | • 验证：必须是有效的 URL 结构 (例如 `https://login.microsoftonline.com/...`)。 |
| **client_id (客户端 ID)** | 输入框 (文本) | 是* | • 身份提供商 (IdP) 分配给应用程序的唯一标识符。 |
| **client_secret (客户端密钥)** | 输入框 (密码) | 是* | • 内容默认应被掩盖 (显示为圆点)。<br>• 包含 "显示/隐藏" 眼睛图标以切换可见性。 |
| **Expiration Date (过期日期)** | 日期选择器 / 展示 | 否 | • 展示密钥或证书的过期日期。<br>• 示例：`2025-06-28`。 |
| **Status (状态)** | 徽章 | 只读 | • 指示 SSO 配置的当前状态 (例如 `Inactive/未激活`, `Active/活跃`)。<br>• 新创建时的默认状态可能为 `Inactive`，直到验证通过。 |

### 4.2 2FA (Two-Factor Authentication) Configuration (双重认证配置)
**目标：** 强制客户用户使用额外的安全措施。

**UI 布局：**
*   **章节标题：** 2FA(Two-Factor Authentication) Configuration

**字段与逻辑：**

| 字段名称 | 类型 | 必填 | 描述/逻辑 |
| :--- | :--- | :--- | :--- |
| **Open 2FA (开启 2FA)** | 切换开关 | 是 | • **默认：** 关闭<br>• 如果 **开启**：强制与此客户关联的所有用户使用 2FA。 |

---

## 5. 步骤 3: Legal Entities (法律实体)
**目标：** 注册用于运营的法律实体。

**UI 布局：**
*   **功能区：**
    *   **Create New Entity (创建新实体)**: 弹出对话框填写实体详情。
    *   **Link Existing Entity (关联现有实体)**: 从系统已有实体库中选择并关联。
*   **列表展示：** 已添加/关联的实体列表，支持编辑和删除操作。

**创建实体字段：**
*   **Entity Name (实体名称)** (必填)
*   **Entity Code (实体代码)** (必填)
*   **Country (国家)** (必填)
*   **Address (地址)** (选填)

---

## 6. 步骤 4: Client Admin (客户管理员)
**目标：** 创建或关联第一个管理员账户。

**UI 布局：**
*   **选项卡/按钮：**
    *   **Create New Admin (创建新管理员)**: 填写新用户信息。
    *   **Link Existing User (关联现有用户)**: 从现有用户列表中选择。

**创建管理员字段：**
*   **Basic Info (基本信息)**:
    *   **Full Name (全名)** (必填)
    *   **Email Address (邮箱地址)** (必填)
    *   **Phone Number (电话号码)**: 包括国家代码前缀选择。
    *   **Login By (登录方式)**: `Butter Account` 或 `SSO`。
    *   **Effective Start/End Date (生效/失效日期)**
    *   **Allowed Switch System (允许切换系统)**: `All`, `HRMS`, `Athena`。
*   **Location Info (位置信息)**:
    *   **Location (所在地)**
    *   **Time Zone (时区)**
    *   **Language (语言)**

---

## 7. 验证与错误处理
*   **必填字段：**
    *   **Basic Profile**: Full Name, Display Name, Client Code, Company Location, 至少选择一种 Service Type。
    *   **Security**: 如果启用了 "Open SSO"，用户必须填写所有必填的 SSO 字段。
    *   **Legal Entities**: 至少添加或关联一个实体（根据现有逻辑推断，通常需要至少一个）。
    *   **Client Admin**: 必须创建或关联一个管理员。
*   **格式验证：**
    *   Email 格式验证。
    *   URL 格式验证 (issuer_uri)。
