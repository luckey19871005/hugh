# 数据字典

## users
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| openid | string | 用户 openid |
| phone | string | 手机号 |
| members | array | 常用成员 |

## admins
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| openid | string | 管理员 openid |
| role | string | 角色 |

## events
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| title | string | 活动标题 |
| cover | string | 封面图片 |
| location | string | 地点 |
| ageRange | string | 适龄 |
| description | string | 图文详情 |
| isPublished | boolean | 上下架 |

## sessions
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| eventId | string | 活动 ID |
| title | string | 场次标题 |
| startTime | string | 开始时间 |
| endTime | string | 结束时间 |
| quota | number | 名额 |
| deadline | string | 报名截止 |

## tickets
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| sessionId | string | 场次 ID |
| name | string | 票种名称 |
| price | number | 价格 |
| rule | string | 规则 |

## orders
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| openid | string | 用户 openid |
| sessionId | string | 场次 ID |
| tickets | array | 票种明细 |
| amount | number | 订单金额 |
| status | string | pending/paid/canceled/refund |
| createdAt | date | 创建时间 |
| paidAt | date | 支付时间 |

## payments
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| orderId | string | 订单 ID |
| prepay_id | string | 预支付 ID |
| transaction_id | string | 支付流水号 |
| status | string | pending/success |
| raw | string | 回调原文 |

## checkins
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| orderId | string | 订单 ID |
| checker | string | 核销人 |
| checkedInAt | date | 核销时间 |
