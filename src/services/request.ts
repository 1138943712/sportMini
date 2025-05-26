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
    const result = await Taro.request({
      url: `${config.baseURL}${url}`,
      method,
      data,
      header: {
        ...config.header,
        ...header
      },
      timeout: config.timeout
    })

    return result as unknown as T
  } catch (error) {
    console.error('请求错误：', error)
    throw error
  }
}
