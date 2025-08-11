interface RequestConfig {
  baseURL: string;
  timeout?: number;
  header?: Record<string, string>;
}

// 环境配置
export const config: RequestConfig = {
  baseURL: process.env.NODE_ENV === 'development'
    ? 'https://test.tizhilian.com'
    : 'https://tizhilian.com',
  timeout: 10000,
  header: {
    'Content-Type': 'application/json'
  }
}
