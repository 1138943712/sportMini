import {request} from '@/services/request'

// 新建订单
export const createOrder = async (data: Pay.CreateOrder) => {
  return request({
    url: '/api/miniapp/payment/wxpay/create ',
    method: 'POST',
    data,
  })
}
// 查询支付订单状态
export const queryOrderStatus = async (data: {
  orderNo: string;
}) => {
  return request({
    url: '/api/miniapp/payment/order/status',
    method: 'GET',
    data,
  })
}
