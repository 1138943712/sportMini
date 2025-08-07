declare namespace Pay {
  interface CreateOrder {
    /** 业务订单号,示例值(ORDER_123456789) */
    businessOrderNo: string;
    /** 业务类型：1-会员充值，2-家长账户充值，3-团体账户充值，4-课程报名,示例值(1) */
    businessType: number;
    /** 业务ID,示例值(123) */ 
    businessId: number;
    /** 支付类型：1-现金，2-微信支付，3-支付宝，4-银行卡，5-账户余额,示例值(2) */
    paymentType: Common.PayType;
    /** 支付金额,示例值(100) */
    amount: number;
    /** 用户ID,示例值(1001) */
    userId: number;
    /** 支付成功后的回调地址,示例值(https://www.example.com/callback) */
    notifyUrl?: string;
    /** 支付成功后的前端跳转地址,示例值(https://www.example.com/result) */
    returnUrl?: string;
    /** 用户IP地址,示例值(192.168.1.1) */
    clientIp?: string;
    /** 订单备注,示例值(充值会员卡) */
    remark?: string;
    /** 微信用户openid（小程序支付必填）,示例值(oUpF8uMuAJO_M2pxb1Q9zNjWeS6o) */
    openid?: string;
    /** 支付场景：JSAPI-小程序/公众号支付，NATIVE-扫码支付，APP-APP支付,示例值(JSAPI) */
    tradeType?: string;
    /** 支付宝用户ID（支付宝支付时使用）,示例值(2088102177846834) */
    alipayUserId?: string;
    /** 支付端类型：web-Web端，miniapp-小程序端,示例值(miniapp) */
    clientType?: string;
  }
}
