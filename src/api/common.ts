import { request } from "@/services/request";

// 发送验证码
export const sendSmsCodeApi = (params: Common.SendParams) => {
  return request({
    url: '/api/sms/send',
    method: 'POST',
    data: params
  })
}
