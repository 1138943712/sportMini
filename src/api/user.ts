import {request} from '@/services/request'

// 小程序微信注册
export const register = async (data: User.RegisterParams) => {
  return request({
    url: '/api/wechat/register',
    method: 'POST',
    data
  })
}

// 小程序手机号登录
export const login = async (data: User.LoginParams) => {
  return request({
    url: '/api/wechat/phone-login',
    method: 'POST',
    data
  })
}
// 小程序微信登录
export const wechatLogin = async (data: User.LoginWxParams) => {
  return request({
    url: '/api/wechat/login',
    method: 'POST',
    data
  })
}
// 获取当前登录用户信息
export const getUserInfo = async () => {
  return request({
    url: '/api/system/user/info',
    method: 'GET',
  })
}
// 账号密码登录
export const loginPassword = async (data: User.LoginParamsPassword) => {
  return request({
    url: '/api/system/user/login',
    method: 'POST',
    data
  })
}
// 更新用户信息
export const updateUserInfo = async (data: User.UpdateUserInfo) => {
  return request({
    url: '/api/system/user',
    method: 'PUT',
    data
  })
}

