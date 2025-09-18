import Taro from '@tarojs/taro'

// 定义拦截器链类型
interface InterceptorChain {
  requestParams: any
  proceed: (params: any) => Promise<any>
}

// 定义响应数据类型
interface ApiResponse {
  statusCode: number
  data?: {
    code: number
    msg?: string
    data?: any
  }
}

// 扩展Error类型以支持业务错误标记
interface BusinessError extends Error {
  isBusinessError?: boolean
}

// 请求拦截
export const requestInterceptor = function (chain: InterceptorChain) {
  const requestParams = chain.requestParams
  const { header, data } = requestParams

  // 获取token
  const token = Taro.getStorageSync('token')

  requestParams.header = {
    ...header,
    'Authorization': token ? `${token}` : ''
  }

  return chain.proceed(requestParams)
}

// 响应拦截
export const responseInterceptor = function (chain: InterceptorChain) {
  const requestParams = chain.requestParams

  return chain.proceed(requestParams).then(res => {
    const { statusCode, data } = res

    if (statusCode !== 200) {
      // 处理错误
      const errorMessage = data?.msg || '请求失败'
      return Promise.reject(new Error(errorMessage))
    }

    // 检查data是否存在
    if (!data) {
      return Promise.reject(new Error('响应数据为空'))
    }

    if (data.code !== 200) {
      // 处理业务错误
      const errorMessage = data.msg || '操作失败'
      console.log('业务错误：', errorMessage)
      Taro.showToast({
        title: errorMessage,
        icon: 'none'
      })
      // 创建一个标记过的错误，避免在catch中重复处理
      const businessError = new Error(errorMessage) as BusinessError
      businessError.isBusinessError = true
      return Promise.reject(businessError)
    }

    return data.data
  }).catch((error: BusinessError) => {
    // 只处理非业务错误
    if (!error.isBusinessError) {
      console.error('响应拦截器错误：', error)
      const errorMessage = error.msg || '网络请求失败'
      Taro.showToast({
        title: errorMessage,
        icon: 'none'
      })
    }
    return Promise.reject(error)
  })
}
