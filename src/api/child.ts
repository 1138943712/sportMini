import { request } from "@/services/request";

// 添加子女
export const addChildApi = (params: Child.Children) => {
  return request({
    url: '/api/children',
    method: 'POST',
    data: params
  })
}
// 编辑子女
export const editChildApi = ( params: Child.Children) => {
  return request({
    url: `/api/children`,
    method: 'PUT',
    data: params
  })
}
// 获取子女详情
export const getChildDetailApi = (id: number) => {
  return request<Child.Children>({
    url: `/api/children/${id}`,
    method: 'GET',
  })
}
// 搜索子女
export const searchChildApi = (params:any) => {
  return request<Child.Children[]>({
    url: `/api/children/search`,
    method: 'GET',
    data: params
  })
}
