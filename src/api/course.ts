import { request } from '@/services/request'

// 获取课程列表
export const getCourses = async (data: {
  pageNum: number;
  pageSize: number;
  keyword: string;
}) => {
  return request({
    url: '/api/course/list',
    method: 'GET',
    data
  })
}
// 获取课程详情
export const getCourseDetail = async (data: {
  id: number;
}) => {
  return request({
    url: `/api/course/${data.id}`,
    method: 'GET',
  })
}
// 课程报名
export const enrollCourse = async (data: Course.EnrollCourse) => {
  return request({
    url: `/api/course/enroll`,
    method: 'POST',
    data
  })
}
// 获取课程报名详情
export const getCourseEnrollDetail = async (data: {
  id: number;
}) => {
  return request({
    url: `/api/course/enrollment/detail/${data.id}`,
    method: 'GET',
  })
}
