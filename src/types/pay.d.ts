
declare namespace Pay {
  interface CreateOrder {
    /** 支付订单号,示例值(2025123456789034567890) */
    payOrderNo: string;
    /** 支付方式：1-现金，2-微信支付，3-支付宝，4-银行卡，5-账户余额,示例值(2) */
    paymentType: number;
    /** 客户端类型：1-PC，2-H5，3-小程序，4-APP,示例值(2) */
    clientType?: number;
    /** 微信openid（微信支付必填）,示例值(oUpF8uMuAJO_M2pxb1Q9zNjWeS6o) */
    openid?: string;
    /** 支付密码（账户余额支付时需要） */
    payPassword?: string;
    /** 操作员ID（现金支付时填写） */
    operatorId?: number;
    /** 操作员姓名（现金支付时填写） */
    operatorName?: string;
    /** 支付备注 */
    payRemark?: string;
    /** 回调地址,示例值(https://www.example.com/callback) */
    notifyUrl?: string;
    /** 返回地址,示例值(https://www.example.com/result) */
    returnUrl?: string;

  }


}
