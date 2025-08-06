declare namespace Common {
  interface SendParams {
    phone: string;
    type: string; // 短信类型：verification-验证码短信，marketing-营销短信，notification-通知短信,可用值:verification,marketing,notification,示例值(verification)
  }
  // 1-现金，2-微信支付，3-支付宝，4-银行卡，5-账户余额
  export enum PayType {
    CASH = 1,
    WECHAT = 2,
    ALIPAY = 3,
    BANKCARD = 4,
    ACCOUNT = 5,
  }



}
