import { request } from '@/services/request'

// 获取课程列表
export const getCourses = async (data: {
  pageNum: number;
  pageSize: number;
  courseType: number;
  keyword: string;
}) => {
  return request({
    url: '/api/course/list',
    method: 'GET',
    data
  })
}
