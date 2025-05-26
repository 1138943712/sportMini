import Taro from '@tarojs/taro'

// 请求拦截
export const requestInterceptor = function (chain) {
  const requestParams = chain.requestParams
  const { header, data } = requestParams

  // 获取token
  const token = Taro.getStorageSync('token')

  requestParams.header = {
    ...header,
    'Authorization': token ? `Bearer ${token}` : ''
  }

  return chain.proceed(requestParams)
}

// 响应拦截
export const responseInterceptor = function (chain) {
  const requestParams = chain.requestParams

  return chain.proceed(requestParams).then(res => {
    const { statusCode, data } = res

    if (statusCode !== 200) {
      // 处理错误
      return Promise.reject(new Error(data.message || '请求失败'))
    }

    if (data.code !== 0) {
      // 处理业务错误
      Taro.showToast({
        title: data.message || '操作失败',
        icon: 'none'
      })
      return Promise.reject(new Error(data.message))
    }
    
    return data.data
  })
}
