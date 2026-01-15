# 玩儿趣活动报名与收费小程序

基于微信小程序 + 云开发（CloudBase）的活动报名与收费系统，覆盖家长端报名、订单支付、管理员活动管理、核销与退款流程。

## 目录结构
```
miniprogram/        # 小程序端
cloudfunctions/     # 云函数
docs/               # 信息架构与数据字典
```

## 功能概览
- 活动列表/详情
- 3 步报名（票种选择 -> 填写信息 -> 订单确认/支付）
- 订单中心与电子凭证
- 管理端活动管理、报名名单、核销签到、退款管理
- 支付回调幂等处理（示例）

## 运行环境
- 微信开发者工具
- 云开发（CloudBase）环境
- TDesign Mini Program 组件库

## 初始化步骤

### 1. 创建云开发环境
1. 打开微信开发者工具，导入项目（选择 `/workspace/hugh`）。
2. 在云开发控制台创建环境（如 `wanqu-prod`）。
3. 将小程序 `AppID` 绑定到云开发环境。

### 2. 安装小程序依赖
1. 进入 `miniprogram/` 目录运行 `npm install`。
2. 在微信开发者工具中点击“工具 -> 构建 npm”。

### 3. 初始化数据库
在云开发控制台创建以下集合：
- users
- admins
- events
- sessions
- tickets
- orders
- payments
- checkins
- refunds

建议在 `events/sessions/tickets` 中插入示例数据以验证流程。

### 4. 部署云函数
在微信开发者工具中逐个上传 `cloudfunctions/` 下的云函数：
- listEvents
- getEvent
- createOrder
- createPrepay
- payNotify
- adminLogin
- saveEvent
- listSignups
- checkin
- refund
- exportSignups

### 5. 支付配置（需商户信息）
微信支付涉及敏感信息，请通过云环境变量或云函数配置：
- `WECHAT_MCH_ID`
- `WECHAT_SERIAL_NO`
- `WECHAT_API_V3_KEY`
- `WECHAT_PRIVATE_KEY`

`cloudfunctions/createPrepay` 与 `payNotify` 已预留签名与回调处理位置，请替换 `mock_sign` 与 `mock_prepay` 实现真实支付逻辑，并在 `payNotify` 中验证签名、订单金额与商户号。

### 6. 回调地址
- 商户平台配置：支付结果通知指向云函数 HTTP 触发器地址（`payNotify`）。
- 确保回调中传入 `orderId/transactionId` 并进行幂等处理。

## 本地模拟脚本
本项目使用云函数进行核心流程。可通过云控制台 “测试” 或 `wx.cloud.callFunction` 进行模拟调用：
- `createOrder` -> `createPrepay` -> `payNotify`。

也可使用脚本模拟支付回调（需配置 HTTP 触发器）：\n\n```bash\nORDER_ID=xxx PAY_NOTIFY_URL=https://<云函数HTTP地址> node scripts/simulate-pay-notify.js\n```

## 常见问题排查
- **页面空白**：确认 `miniprogram` 中已经“构建 npm”。
- **云函数调用失败**：确认云函数已上传并处于同一环境。
- **支付失败**：检查商户参数与证书是否配置正确。

## 文档
- 信息架构与流程：`docs/ia-flow.md`
- 数据字典：`docs/data-dictionary.md`
