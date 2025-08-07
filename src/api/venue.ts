import { request } from '@/services/request'

// 场地信息类型定义
export interface Venue {
  id: number
  name: string
  deptId: number
  deptName: string
  description: string
  imagePaths: string
  status: number
  statusName: string
  createBy: string
  createTime: string
  updateBy: string
  updateTime: string
}

// 场地列表
const getVenueList = async (data: Venue.ListItem) => {
  return request({
    url: '/api/venue/list',
    method: 'GET',
    data
  })
}
// 查询场地排期信息
const getVenueSchedule = async (data?: {
  deptId?: number;
  startDate?: string;
  endDate?: string;
  id?: number;

}): Promise<Venue.ScheduleItem[]> => {
  return request({
    url: '/api/venue/schedule',
    method: 'GET',
    data
  })
}
// 新增场地预约
const addVenueBooking = async (data: Venue.Reservation) => {

  return request({
    url: '/api/venue/reservation',
    method: 'POST',
    data
  })
}
// 根据id获取预约详情
const getVenueBookingDetail = async (data: {
  id: number;
}) => {
  return request({
    url: `/api/venue/reservation/${data.id}`,
    method: 'GET',
    data
  })
}
// 取消预约
const cancelVenueBooking = async (data: {
  id: number;
}) => {
  return request({
    url: `/api/venue/reservation/cancel/${data.id}`,
    method: 'PUT',

  })
}
// 分页查询场地预约列表
export const getVenueBookingList = async (data: {
  pageNum: number;
  pageSize: number;
  keyword: string;
  userId: number;

}) => {
  return request({
    url: `/api/venue/reservation/list`,
    method: 'GET',
    data
  })
}


export { getVenueList, getVenueSchedule, addVenueBooking, getVenueBookingDetail, cancelVenueBooking }

