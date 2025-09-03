declare namespace Dept {
  interface ListItem {
    pageNum?: number
    pageSize?: number
    status?: number
    deptType?: number
    keyword?: string
  }
  
  interface GymItem {
    id: number
    parentId: number
    deptName: string
    orderNum: number
    leader: string
    phone: string
    email: string | null
    address: string
    longitude: number
    latitude: number
    imageUrl: string
    deptType: number
    status: number
    deleted: number
    createBy: string
    createTime: string
    updateBy: string
    updateTime: string
    remark: string | null
  }
}
