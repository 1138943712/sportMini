declare namespace Member {
  interface CardInfo {
    id: number; // 会员卡ID
    cardNo: string; // 卡号
    userId?: number; // 用户ID
    cardType: number; // 卡类型：1-普通会员卡，2-次卡，3-时间卡，4-折扣卡
    balance: number; // 余额
    totalPoints: number; // 积分总数
    availablePoints: number; // 可用积分
    totalAmount: number; // 累计消费金额
    startDate: string; // 开卡日期
    endDate: string; // 到期日期
    timesLimit: number; // 次数限制（针对次卡）
    timesUsed: number; // 已使用次数
    status: number; // 状态：0-冻结，1-正常，2-已过期，3-退卡
    remark: string; // 备注
    operatorId: number; // 操作员ID
    operatorName: string; // 操作员名称
  }

  interface Recharge {
    cardId: number; // 会员卡ID
    amount: number; // 充值金额
    paymentType: Common.PayType; // 支付方式：1-现金，2-微信，3-支付宝，4-银行卡
    operatorId: number; // 操作员ID
    operatorName: string; // 操作员名称
    openid: string; // 微信openid
    clientType: number; // 客户端类型：1-Web端，2-小程序端，3-APP端，4-H5端,示例值(2)

  }
    // 会员开卡
  interface OpenCard {
    id?: number // 会员卡ID
    cardNo?: string // 卡号
    userId?: number // 用户ID
    cardType: number // 卡类型：1-普通会员卡，2-次卡，3-时间卡，4-折扣卡
    balance?: number // 余额
    totalPoints?: number // 积分总数
    availablePoints?: number // 可用积分
    totalAmount?: number // 累计消费金额
    startDate?: string // 开卡日期
    endDate?: string // 到期日期
    timesLimit?: number // 次数限制（针对次卡）
    timesUsed?: number // 已使用次数
    status: number // 状态：0-冻结，1-正常，2-已过期，3-退卡
    remark?: string // 备注
    operatorId?: number // 操作员ID
    operatorName?: string // 操作员名称
  }
}
