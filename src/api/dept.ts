import {request} from '@/services/request'

// 获取体育馆列表
export const getGymList = async (data: Dept.ListItem) => {
  return request({
    url: '/api/system/dept/list',
    method: 'GET',
    data,
    skipTokenInUrl: true // 在gym-selection页面不在URL中添加token
  })
}
