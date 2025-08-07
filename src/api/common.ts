import { request } from "@/services/request";

// 发送验证码
export const sendSmsCodeApi = (params: Common.SendParams) => {
  return request({
    url: '/api/sms/send',
    method: 'POST',
    data: params
  })
}
// 上传文件
export const uploadFileApi = (params: FormData) => {

  return request({
    url: '/api/files/avatar/upload',
    method: 'POST',
    data: params,
    header: {
      'Content-Type': 'multipart/form-data'
    },

  })
}

