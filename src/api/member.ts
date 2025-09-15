import { request } from '@/services/request'
// 查询会员信息
export const memberInfo = async (data: {
  userId: number;
}) => {
  return request({
    url: `/api/member/overview/${data.userId}`,
    method: 'GET',
  })
}


// 会员充值
export const memberRecharge = async (data: Member.Recharge) => {
  return request({
    url: '/api/member/card/recharge/pay',
    method: 'POST',
    data
  })
}
// 会员开卡
export const memberOpenCard = async (data: Member.OpenCard) => {
  return request({
    url: '/api/member/card',
    method: 'POST',
    data
  })
}
// 会员签到
export const memberCheckIn = async (data: { userId: number; }) => {
  return request({
    url: '/api/member/checkin/doCheckin',
    method: 'POST',
    data
  })
}
