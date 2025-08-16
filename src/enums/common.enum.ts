export enum PayType {
  CASH = 1,
  WECHAT = 2,
  ALIPAY = 3,
  BANKCARD = 4,
  ACCOUNT = 5,
}
export enum OrderType {
  // 业务类型：1-会员充值，2-家长账户充值，3-团体账户充值，4-课程报名，5-场地预订，6-商品订单，7-租赁订单，8-销售订单，9-积分商品兑换
  MEMBER_RECHARGE = 1,
  PARENT_RECHARGE = 2,
  GROUP_RECHARGE = 3,
  COURSE = 4,
  SPACE = 5,
  PRODUCT = 6,
  RENT = 7,
  SALE = 8,
  INTEGRAL = 9,



}
// 支付状态 0-待支付，1-已报名，2-已取消，3-已完成
export enum PayStatus {
  WAIT = 0,
  SUCCESS = 1,
  CANCEL = 2,
  DONE = 3,
}
// 支付状态的文字描述
export const PayStatusDesc = {
  [PayStatus.WAIT]: '待支付',
  [PayStatus.SUCCESS]: '已报名',
  [PayStatus.CANCEL]: '已取消',
  [PayStatus.DONE]: '已完成',
}
// 支付类型的文字描述
export const PayTypeDesc = {
  [PayType.CASH]: '现金',
  [PayType.WECHAT]: '微信',
  [PayType.ALIPAY]: '支付宝',
  [PayType.BANKCARD]: '银行卡',
  [PayType.ACCOUNT]: '账户',
}
// 订单类型的文字描述
export const OrderTypeDesc = {
  [OrderType.MEMBER_RECHARGE]: '会员充值',
  [OrderType.PARENT_RECHARGE]: '家长账户充值',
  [OrderType.GROUP_RECHARGE]: '团体账户充值',
  [OrderType.COURSE]: '课程报名',
  [OrderType.SPACE]: '场地预订',
  [OrderType.PRODUCT]: '商品订单',
  [OrderType.RENT]: '租赁订单',
  [OrderType.SALE]: '销售订单',
  [OrderType.INTEGRAL]: '积分商品兑换',

}
// 支付状态的颜色
export const PayStatusColor = {
  [PayStatus.WAIT]: '#1890ff',
  [PayStatus.SUCCESS]: '#52c41a',
  [PayStatus.CANCEL]: '#ff4d4f',
  [PayStatus.DONE]: '#faad14',
}
// 客户端类型
export enum ClientType {
  WEB = 1,
  MINIAPP = 2,
  APP = 3,
  H5 = 4,
}
// 客户端类型的文字描述
export const ClientTypeDesc = {
  [ClientType.WEB]: 'Web端',
  [ClientType.MINIAPP]: '小程序端',
  [ClientType.APP]: 'APP端',
  [ClientType.H5]: 'H5端',
}
// 客户端类型的颜色
export const ClientTypeColor = {
  [ClientType.WEB]: '#1890ff',
  [ClientType.MINIAPP]: '#52c41a',
  [ClientType.APP]: '#ff4d4f',
  [ClientType.H5]: '#faad14',
}

// 课程类别枚举
export enum CourseCategory {
  ALL = 'all',
  BASKETBALL = 'basketball',
  FOOTBALL = 'football',
  SWIMMING = 'swimming',
  TENNIS = 'tennis',
  BADMINTON = 'badminton',
  PINGPONG = 'pingpong',
  FITNESS = 'fitness',
  YOGA = 'yoga',
  DANCE = 'dance',
}

// 课程类别配置
export const CourseCategoryConfig = [
  { id: CourseCategory.ALL, name: '全部', icon: '🏃' },
  { id: CourseCategory.BASKETBALL, name: '篮球', icon: '🏀' },
  { id: CourseCategory.FOOTBALL, name: '足球', icon: '⚽' },
  { id: CourseCategory.SWIMMING, name: '游泳', icon: '🏊' },
  { id: CourseCategory.TENNIS, name: '网球', icon: '🎾' },
  { id: CourseCategory.BADMINTON, name: '羽毛球', icon: '🏸' },
  { id: CourseCategory.PINGPONG, name: '乒乓球', icon: '🏓' },
  { id: CourseCategory.FITNESS, name: '健身', icon: '💪' },
  { id: CourseCategory.YOGA, name: '瑜伽', icon: '🧘' },
  { id: CourseCategory.DANCE, name: '舞蹈', icon: '💃' },
]

// 课程类别描述
export const CourseCategoryDesc = {
  [CourseCategory.ALL]: '全部',
  [CourseCategory.BASKETBALL]: '篮球',
  [CourseCategory.FOOTBALL]: '足球',
  [CourseCategory.SWIMMING]: '游泳',
  [CourseCategory.TENNIS]: '网球',
  [CourseCategory.BADMINTON]: '羽毛球',
  [CourseCategory.PINGPONG]: '乒乓球',
  [CourseCategory.FITNESS]: '健身',
  [CourseCategory.YOGA]: '瑜伽',
  [CourseCategory.DANCE]: '舞蹈',
}








