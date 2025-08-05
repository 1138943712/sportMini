import { request } from '@/services/request'

// 分页查询公告列表
export const getAnnouncements = async (data: {

  pageNum: number;
  pageSize: number;
}) => {
  return request({
    url: '/api/announcements/list',
    method: 'GET',
    data
  })
}
