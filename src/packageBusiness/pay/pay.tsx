import React, { useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { Button, Checkbox, Popup } from '@nutui/nutui-react-taro'
import Taro, { useRouter } from '@tarojs/taro'
import './pay.scss'
import PaymentInfo, { OrderType } from '@/components/PaymentInfo'
import { PayType } from '@/enums/common.enum'
import useUserStore from '@/store/user'
import { createOrder, queryOrderStatus } from '@/api/pay'


const mockMemberCard = {
  name: '尊享会员卡',
  desc: '享受9折优惠，专属客服',
  usable: true
}

const payMethods = [
  { key: 'wechat', name: '微信支付', icon: require('@/assets/images/wechatPay.svg'), checked: true },
  // { key: 'balance', name: '余额支付', icon: '💰', checked: false }
]

const insuranceFee = 0

// 模拟订单数据


const Pay: React.FC = () => {
  const router = useRouter()
  const { userInfo, fetchUserInfo } = useUserStore()
  const [payType, setPayType] = useState('wechat')
  const [agree, setAgree] = useState(false)
  const [useInsurance, setUseInsurance] = useState(true)
  const [showDetail, setShowDetail] = useState(false)
  const [orderType, setOrderType] = useState<OrderType>(OrderType.COURSE)
  const [orderNo, setOrderNo] = useState<string>('')
  const [timeDate, setTimeDate] = useState()

  const [orderDetail, setOrderDetail] = useState({})


  const total = (orderDetail as any).price + (useInsurance ? insuranceFee : 0)

  // 从路由参数获取订单信息
  useEffect(() => {
    const params = router.params
    const orderNo = params.orderNo as string
    if (orderNo) {
      setOrderNo(orderNo)

    }



    if (params.orderType) {
      setOrderType(params.orderType as OrderType)
    }
  }, [router.params])

  // 获取用户信息
  useEffect(() => {
    if (!userInfo) {
      fetchUserInfo()
    }
  }, [userInfo, fetchUserInfo])
  // useEffect(() => {
  //   if (!orderNo || !timeDate) return;

  //   let isFinished = false;
  //   Taro.showLoading({ title: '加载中', mask: true });

  //   const timer = setInterval(() => {
  //     queryOrderStatus({ payOrderNo: orderNo }).then(res => {
  //       if (res.data.paymentStatus === 1 && !isFinished) {
  //         isFinished = true;
  //         Taro.hideLoading();
  //         Taro.showToast({ title: '支付成功', icon: 'success' });
  //         clearInterval(timer);
  //         setTimeout(() => {
  //           Taro.navigateBack({ delta: 1 });
  //         }, 800); // 延迟跳转，保证 toast 能看到
  //       }
  //     });
  //   }, 5000);

  //   return () => {
  //     clearInterval(timer);
  //     Taro.hideLoading();
  //   };
  // }, [orderNo, timeDate]);
  const handlePay = () => {
    if(!agree) {
      Taro.showToast({
        title: '请先同意支付协议',
        icon: 'none'
      })
      return
    }

    if (!userInfo?.id) {
      Taro.showToast({
        title: '用户信息获取失败，请重试',
        icon: 'none'
      })
      return
    }

    console.log('支付信息接口，订单详情', orderDetail)

    // 根据订单类型设置业务类型
    const getBusinessType = (orderType: OrderType) => {
      switch (orderType) {
        case OrderType.COURSE:
          return 4 // 课程报名
        case OrderType.VENUE:
          return 5 // 场地预约（可能需要后端确认具体数值）
        default:
          return 4
      }
    }

    const postData = {

      paymentType: PayType.WECHAT,
      clientType: 2,
      openid: Taro.getStorageSync('openid'),
      businessType: getBusinessType(orderType),
      payOrderNo: orderNo,

    }

    console.log('支付参数:', postData)
    createOrder(postData).then(res => {
      console.log('支付参数:', res)
      const payParams = JSON.parse(res.payParams) as any
      payParams.package = payParams.packageVal

      Taro.requestPayment({
        ...payParams,
        success: (res) => {
          console.log('支付成功:', res)
          // 支付成功后，查询订单状态
          queryOrderStatus({ payOrderNo: orderNo }).then(res1 => {
            console.log('查询订单状态:', res1);

            if (res1?.paymentStatus === 1) {
              Taro.showToast({
                title: '支付成功',
                icon: 'success'
              })
              setTimeout(() => {
                Taro.navigateBack({ delta: 1 });
              }, 800); // 延迟跳转，保证 toast 能看到
            } else {
              Taro.showToast({
                title: '支付失败',
                icon: 'none'
              })
            }
          })



        },
        fail: (res) => {
          console.log('支付失败:', res)
          Taro.showToast({
            title: '支付失败',
            icon: 'none'
          })
        }
      })
    })

    // TODO: 调用支付接口
  }

  return (
    <View className='pay-page'>
      {/* 课程/商品信息 */}
      <PaymentInfo  orderNo={orderNo} orderType={orderType} onOrderDetailChange={setOrderDetail as (orderDetail: any) => void} />





      {/* 只有待支付状态才显示支付相关内容 */}
      {(orderDetail as any).status === 0 && (
        <>
          {/* 会员卡信息 */}
          <View className='pay-card pay-member-card'>
            <View className='pay-member-info'>
              <Text className='pay-member-title'>{mockMemberCard.name}</Text>
              <Text className='pay-member-desc'>{mockMemberCard.desc}</Text>
            </View>
            <View className={`pay-member-status${mockMemberCard.usable ? '' : ' disabled'}`}>{mockMemberCard.usable ? '可用' : '不可用'}</View>
          </View>

          {/* 支付方式 */}
          <View className='pay-card pay-method-card'>
            <View className='pay-section-title'>支付方式</View>
            <View className='pay-method-list'>
              {payMethods.map(item => (
                <View
                  className={`pay-method-item${payType === item.key ? ' active' : ''}`}
                  key={item.key}
                  onClick={() => setPayType(item.key)}
                >
                  {typeof item.icon === 'string' && !item.icon.includes('/') ? (
                    <Text className='pay-method-icon'>{item.icon}</Text>
                  ) : (
                    <Image className='pay-method-icon' src={item.icon} />
                  )}
                  <Text className='pay-method-name'>{item.name}</Text>
                  <View className={`pay-method-radio${payType === item.key ? ' checked' : ''}`}></View>
                </View>
              ))}
            </View>
          </View>

          {/* 支付协议 */}
          <View className='pay-agreement-row'>
            <Checkbox checked={agree} onChange={setAgree} shape='round' />
            <Text className='pay-agreement-text'>我已阅读并同意</Text>
            <Text className='pay-link'>《支付协议》</Text>
            <Text className='pay-link'>《保险说明》</Text>
          </View>

          {/* 底部支付栏 */}
          <View className='pay-bottom-bar'>
            <View className='pay-bottom-left' onClick={() => setShowDetail(true)}>
              <Text className='pay-detail-link'>支付明细 &gt;</Text>
            </View>
            <View className='pay-bottom-center'>
              <View className='pay-amount'>应付金额 <Text className='pay-amount-value'>￥{total}</Text></View>
            </View>
            <Button
              className='pay-btn'
              type='primary'
              block
              onClick={handlePay}
            >立即支付</Button>
          </View>
        </>
      )}

      {/* 非待支付状态的提示信息 */}
      {(orderDetail as any).status !== 0 && (
        <View className='pay-card pay-status-info'>
          <Text className='pay-status-message'>
            {(orderDetail as any).status === 1 && '订单已支付完成'}
            {(orderDetail as any).status === 2 && '订单已取消'}
            {(orderDetail as any).status === 3 && '订单已完成'}
            {((orderDetail as any).status === undefined || (orderDetail as any).status > 3) && '订单状态异常'}
          </Text>
        </View>
      )}

      {/* 支付明细弹窗 */}
      <Popup visible={showDetail} position='bottom' round onClose={() => setShowDetail(false)}>
        <View className='pay-detail-popup'>
          <View className='pay-detail-title'>支付明细</View>
          <View className='pay-detail-row'>
            <Text>课程/商品</Text>
            <Text>{(orderDetail as any).title}</Text>
          </View>
          <View className='pay-detail-row'>
            <Text>单价</Text>
            <Text>￥{(orderDetail as any).price}</Text>
          </View>
          <View className='pay-detail-row'>
            <Text>会员卡</Text>
            <Text>{mockMemberCard.name}</Text>
          </View>
          <View className='pay-detail-row pay-detail-insurance'>
            <Checkbox checked={useInsurance} onChange={setUseInsurance} shape='round' />
            <Text className='pay-insurance-text'>是否使用保险</Text>
            {useInsurance && <Text className='pay-insurance-fee'>+￥{insuranceFee}</Text>}
          </View>
          <View className='pay-detail-row pay-detail-total'>
            <Text>应付总额</Text>
            <Text className='pay-detail-total-value'>￥{total}</Text>
          </View>
          <Button className='pay-detail-close' type='primary' block onClick={() => setShowDetail(false)}>关闭</Button>
        </View>
      </Popup>
    </View>
  )
}

export default Pay
