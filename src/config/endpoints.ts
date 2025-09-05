// 端点配置文件

// 定义端点类型
export interface Endpoint {
  id: number
  name: string
  color: string
  icon: string
  description: string
  route: string
}

// 端点配置数据
export const endpoints: Endpoint[] = [
  {
    id: 1,
    name: '会员端',
    color: '#29B6F6',
    icon: 'user',
    description: '管理会员信息、预约服务',
    route: '/packageMember/member/member'
  },
  // {
  //   id: 2,
  //   name: '家长端',
  //   color: '#FFB74D',
  //   icon: 'home',
  //   description: '查看孩子课程、消费记录',
  //   route: '/packageParent/home/index'
  // },
  // {
  //   id: 3,
  //   name: '团体端',
  //   color: '#FF8A65',
  //   icon: 'group',
  //   description: '团队预约、团体活动管理',
  //   route: '/pages/group/group'
  // },
  // {
  //   id: 4,
  //   name: '员工端',
  //   color: '#2196F3',
  //   icon: 'user-add',
  //   description: '员工管理、服务记录',
  //   route: '/pages/staff/staff'
  // },
  // {
  //   id: 5,
  //   name: '教练端',
  //   color: '#3F51B5',
  //   icon: 'star',
  //   description: '课程安排、学员管理',
  //   route: '/pages/coach/coach'
  // },
]
