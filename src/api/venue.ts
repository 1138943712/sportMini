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
}): Promise<Venue.ScheduleItem[]> => {
  return request({
    url: '/api/venue/schedule',
    method: 'GET',
    data
  })
}

export { getVenueList, getVenueSchedule }
