import {request} from '@/services/request'

// 新建订单
export const createOrder = async (data: Pay.CreateOrder) => {
  return request({
    url: '/api/payment/unified-pay',
    method: 'POST',
    data,
  })
}
// 查询支付订单状态
export const queryOrderStatus = async (data: {
  payOrderNo: string;
}) => {
  return request({
    url: `/api/payment/query/${data.payOrderNo}`,
    method: 'GET',
  })
}
// 支付订单详情
export const getOrderDetail = async (data: {
  orderNo: string;
}) => {
  return request({
    url: `/api/payment/order/detail/${data.orderNo}`,
    method: 'GET',
  })
}
// 我的支付订单列表
export const getMyOrderList = async (data: {
  pageNum: number;
  pageSize: number;
  businessType: number;
  payStatus?: number;
  orderName?: string;

}) => {
  return request({
    url: '/api/payment/my/orders',
    method: 'GET',
    data,
  })
}
