// 防抖函数
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null

  return function (...args: Parameters<T>) {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => {
      func.apply(this, args)
    }, wait)
  }
}

// 节流函数
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let previous = 0

  return function (...args: Parameters<T>) {
    const now = Date.now()
    if (now - previous > wait) {
      func.apply(this, args)
      previous = now
    }
  }
}

// 深拷贝
export const deepClone = <T>(obj: T): T => {
  if (obj === null || typeof obj !== 'object') return obj

  if (obj instanceof Date) return new Date(obj.getTime()) as any
  if (obj instanceof RegExp) return new RegExp(obj) as any

  if (Array.isArray(obj)) {
    return obj.map(item => deepClone(item)) as any
  }

  const cloneObj = {} as T
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      cloneObj[key] = deepClone(obj[key])
    }
  }
  return cloneObj
}

// 随机字符串
export const randomString = (length: number = 32): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

// 金额格式化
export const formatMoney = (amount: number | string, decimals: number = 2): string => {
  const num = parseFloat(amount.toString())
  return num.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
// 将图片加上baseUrl
export const addBaseUrl = (url: string | null | undefined) => {
  if (!url) {
    return ''
  }
  if (url.startsWith('http')) {
    return url
  }
  // 使用项目配置中的baseURL
  const baseURL = process.env.NODE_ENV === 'development'
    ? 'http://182.254.241.218:8227/'
    : 'https://tizhilian.com/'
  return `${baseURL}api/files/avatar/${url}`
}
