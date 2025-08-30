import { request } from '@/services/request'

// 分页查询公告列表
export const getAnnouncements = async (data: {
  pageNum?: number;
  pageSize?: number;
  publishStatus?: number; // 是否已发布：0-全部，1-草稿(未发布)，2-已发布
  importance?: number; // 重要性：1-一般，2-重要，3-紧急
  deptId?: number; // 部门ID
  onlyLatest?: boolean; // 是否仅查询最新公告
  searchValue?: string; // 搜索值
}) => {
  return request({
    url: '/api/announcements/list',
    method: 'GET',
    data
  })
}
