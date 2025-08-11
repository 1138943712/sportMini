import React, { useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { Button, Input } from '@nutui/nutui-react-taro'
import Taro from '@tarojs/taro'
import './member-recharge.scss'
import { memberInfo, memberRecharge, memberOpenCard } from '@/api/member'
import useUserStore from '@/store/user'
import { ClientType, OrderType, PayType } from '@/enums/common.enum'
import { table } from 'console'


const rechargeAmounts = [
  { amount: 100, bonus: 0, desc: '充值100元' },
  { amount: 200, bonus: 20, desc: '充值200元，赠送20元' },
  { amount: 500, bonus: 80, desc: '充值500元，赠送80元' },
  { amount: 1000, bonus: 200, desc: '充值1000元，赠送200元' },
  { amount: 2000, bonus: 500, desc: '充值2000元，赠送500元' },
  { amount: 5000, bonus: 1500, desc: '充值5000元，赠送1500元' }
]

const payMethods = [
  { key: 'wechat', name: '微信支付', icon: require('@/assets/images/wechatPay.svg') },
  { key: 'alipay', name: '支付宝', icon: '💳' }
]

const MemberRecharge: React.FC = () => {
  const { userInfo, fetchUserInfo } = useUserStore()
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState('')
  const [payType, setPayType] = useState('wechat')
  const [loading, setLoading] = useState(false)
  const [memberCard, setMemberCard] = useState<Member.CardInfo | null>(null)
  const [memberLoading, setMemberLoading] = useState(false)
  const [isOpeningCard, setIsOpeningCard] = useState(false)

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount)
    setCustomAmount('')
  }

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value)
    setSelectedAmount(null)
  }

  const getCurrentAmount = () => {
    if (customAmount) {
      return parseFloat(customAmount) || 0
    }
    return selectedAmount || 0
  }

  const getCurrentBonus = () => {
    if (customAmount) return 0
    const selected = rechargeAmounts.find(item => item.amount === selectedAmount)
    return selected?.bonus || 0
  }

  // 获取会员卡信息
  const fetchMemberInfo = async () => {
    if (!userInfo?.id) return

    setMemberLoading(true)
    try {
      const result = await memberInfo({ userId: userInfo.id })
      if (result.memberCards?.length) {
        setMemberCard(result.memberCards[0])
      } else {
        // 如果没有会员卡信息，自动开通会员卡
        await openMemberCard()
      }
    } catch (error) {
      console.error('获取会员卡信息失败:', error)
      // 如果获取失败，尝试开通会员卡
      await openMemberCard()
    } finally {
      setMemberLoading(false)
    }
  }

  // 开通会员卡
  const openMemberCard = async () => {
    if (!userInfo?.id) return

    setIsOpeningCard(true)
    try {
      const openCardData: Member.OpenCard = {
        userId: (userInfo.id),
        cardType: 1, // 默认普通会员卡
        status: 1, // 正常状态
        operatorId: (userInfo.id),
        operatorName: userInfo.username || userInfo.realName || '用户'
      }

      const result = await memberOpenCard(openCardData)
      if (result) {
        setMemberCard(result)
        Taro.showToast({
          title: '会员卡开通成功',
          icon: 'success'
        })
      }
    } catch (error) {
      console.error('开通会员卡失败:', error)
      Taro.showToast({
        title: '开通会员卡失败，请重试',
        icon: 'none'
      })
    } finally {
      setIsOpeningCard(false)
    }
  }

  // 页面加载时获取用户信息和会员卡信息
  useEffect(() => {
    const initData = async () => {
      if (!userInfo) {
        await fetchUserInfo()
      }
    }
    initData()
  }, [])

  // 当用户信息获取后，获取会员卡信息
  useEffect(() => {
    if (userInfo?.id) {
      fetchMemberInfo()
    }
  }, [userInfo])

  const handleRecharge = async () => {
    const amount = getCurrentAmount()
    if (amount <= 0) {
      Taro.showToast({
        title: '请选择充值金额',
        icon: 'none'
      })
      return
    }

    if (amount < 10) {
      Taro.showToast({
        title: '充值金额不能少于10元',
        icon: 'none'
      })
      return
    }

    if (!memberCard?.id) {
      Taro.showToast({
        title: '会员卡信息获取失败，请重试',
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

    setLoading(true)
    try {
      // 调用充值API
     const res = await memberRecharge({
        cardId: memberCard.id,
        amount: amount,
        paymentType: PayType.WECHAT,
        operatorId: userInfo.id,
        operatorName: userInfo.username || userInfo.realName || '用户',
        openid: Taro.getStorageSync('openid'),
        clientType: ClientType.MINIAPP,
      })

     // 跳转到支付页面
     Taro.navigateTo({
      url: '/pages/pay/pay?orderNo=' + res.orderNo + '&orderType=' + OrderType.MEMBER_RECHARGE
     })

      // 重新获取会员卡信息
      await fetchMemberInfo()

      // 返回上一页或跳转到会员页面

    } catch (error) {
      console.error('充值失败:', error)
      Taro.showToast({
        title: '充值失败，请重试',
        icon: 'none'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <View className='recharge-page'>
      {/* 当前余额 */}
      <View className='recharge-card balance-card'>
        <View className='balance-info'>
          <Text className='balance-label'>当前余额</Text>
          <Text className='balance-amount'>
            {memberLoading ? '加载中...' : isOpeningCard ? '正在开通会员卡...' : `￥${memberCard?.balance?.toFixed(2) || '0.00'}`}
          </Text>
          {memberCard && (
            <View className='member-info'>
              <Text className='card-no'>卡号：{memberCard.cardNo}</Text>
              <Text className='points'>积分：{memberCard.availablePoints || 0}</Text>
            </View>
          )}
        </View>
        <View className='balance-icon'>💰</View>
      </View>

      {/* 充值金额选择 */}
      <View className='recharge-card amount-card'>
        <View className='recharge-section-title'>选择充值金额</View>
        <View className='amount-grid'>
          {rechargeAmounts.map(item => (
            <View
              key={item.amount}
              className={`amount-item${selectedAmount === item.amount ? ' active' : ''}`}
              onClick={() => handleAmountSelect(item.amount)}
            >
              <Text className='amount-value'>￥{item.amount}</Text>
              {item.bonus > 0 && (
                <Text className='amount-bonus'>送{item.bonus}元</Text>
              )}
            </View>
          ))}
        </View>

        {/* 自定义金额 */}
        <View className='custom-amount'>
          <Text className='custom-label'>自定义金额</Text>
          <View className='custom-input-wrapper'>
            <Text className='currency-symbol'>￥</Text>
            <Input
              className='custom-input'
              type='number'
              placeholder='请输入充值金额（最低10元）'
              value={customAmount}
              onChange={handleCustomAmountChange}
            />
          </View>
        </View>
      </View>

      {/* 支付方式 */}
      <View className='recharge-card payment-card'>
        <View className='recharge-section-title'>支付方式</View>
        <View className='payment-list'>
          {payMethods.map(item => (
            <View
              key={item.key}
              className={`payment-item${payType === item.key ? ' active' : ''}`}
              onClick={() => setPayType(item.key)}
            >
              {typeof item.icon === 'string' && !item.icon.includes('/') ? (
                <Text className='payment-icon'>{item.icon}</Text>
              ) : (
                <Image className='payment-icon' src={item.icon} />
              )}
              <Text className='payment-name'>{item.name}</Text>
              <View className={`payment-radio${payType === item.key ? ' checked' : ''}`}></View>
            </View>
          ))}
        </View>
      </View>

      {/* 充值说明 */}
      <View className='recharge-card tips-card'>
        <View className='recharge-section-title'>充值说明</View>
        <View className='tips-list'>
          <Text className='tip-item'>• 充值金额实时到账，可用于课程报名、场馆预订等消费</Text>
          <Text className='tip-item'>• 充值赠送金额根据充值档位自动发放</Text>
          <Text className='tip-item'>• 余额不支持提现，请根据实际需求充值</Text>
          <Text className='tip-item'>• 如有疑问，请联系客服：400-123-4567</Text>
        </View>
      </View>

      {/* 底部充值按钮 */}
      <View className='recharge-bottom'>
        <View className='amount-summary'>
          <Text className='summary-label'>充值金额：</Text>
          <Text className='summary-amount'>￥{getCurrentAmount()}</Text>
          {getCurrentBonus() > 0 && (
            <Text className='summary-bonus'>（赠送￥{getCurrentBonus()}）</Text>
          )}
        </View>
        <Button
          className='recharge-btn'
          type='primary'
          loading={loading}
          disabled={getCurrentAmount() <= 0}
          onClick={handleRecharge}
        >
          {loading ? '充值中...' : `立即充值￥${getCurrentAmount()}`}
        </Button>
      </View>
    </View>
  )
}

export default MemberRecharge
