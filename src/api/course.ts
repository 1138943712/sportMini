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
// 获取课程报名列表 用户类型：1-会员，2-子女
export const getCourseEnrollList = async (data: {
  userId: number;
  userType: number;
  pageNum: number;
  pageSize: number;
  enrollmentStatus: number;

}) => {
  return request({
    url: `/api/course/enrolled/list`,
    method: 'GET',
    data
  })
}

// 高级查询课程
export const getCourseList = async (data: {
  pageNum: number;
  pageSize: number;
  keyword: string;
  courseName?: string;
  courseType?: number;
  courseCategory?: string;
  courseLevel?: number;
  status?: number;
  coachId?: number;
  startTime?: string;
  endTime?: string;
}) => {
  return request({
    url: `/api/course/query`,
    method: 'POST',
    data
  })
}
// 课程签到
export const signInCourse = async (data: Course.CourseCheckIn) => {
  return request({
    url: `/api/course/attendance`,
    method: 'POST',
    data
  })
}
