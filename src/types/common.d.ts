declare namespace Sms {
  interface SendParams {
    phone: string;
    type: string; // 短信类型：verification-验证码短信，marketing-营销短信，notification-通知短信,可用值:verification,marketing,notification,示例值(verification)
  }
}
