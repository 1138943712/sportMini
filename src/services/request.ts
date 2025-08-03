import Taro from '@tarojs/taro'
import { config } from './config'
import { requestInterceptor, responseInterceptor } from './interceptors'

// 添加拦截器
Taro.addInterceptor(requestInterceptor)
Taro.addInterceptor(responseInterceptor)

interface RequestOptions {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: any;
  header?: Record<string, string>;
}

export const request = async<T = any>(options: RequestOptions): Promise<T> => {
  const { url, method = 'GET', data, header } = options

  try {
    // 获取存储的token
    const token = Taro.getStorageSync('token')

    const result = await Taro.request({
      url: `${config.baseURL}${url}`,
      method,
      data,
      header: {
        ...config.header,
        ...(token && { Authorization: `${token}` }),
        ...header
      },
      timeout: config.timeout
    })

    return result as unknown as T
  } catch (error) {
    console.error('请求错误：', error)
    // 网络错误或其他异常，显示通用错误提示
    Taro.showToast({
      title: '网络连接失败，请检查网络设置',
      icon: 'none'
    })
    throw error
  }
}
