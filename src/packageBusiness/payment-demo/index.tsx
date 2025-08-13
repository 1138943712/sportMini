import React from 'react'
import { View, Text } from '@tarojs/components'
import PaymentInfo, { OrderType } from '@/components/PaymentInfo'
import './index.scss'

const PaymentDemo: React.FC = () => {
  return (
    <View className='payment-demo'>
      <View className='demo-header'>
        <Text className='demo-title'>支付信息组件演示</Text>
        <Text className='demo-subtitle'>PaymentInfo Component Demo</Text>
      </View>

      <View className='demo-content'>
        <View className='demo-section'>
          <Text className='section-title'>课程订单示例</Text>
          <Text className='section-description'>使用真实API获取课程报名详情</Text>
          <PaymentInfo 
            orderType={OrderType.COURSE}
            orderId="1"
          />
        </View>

        <View className='demo-section'>
          <Text className='section-title'>场地预约示例</Text>
          <Text className='section-description'>使用真实API获取场地预约详情</Text>
          <PaymentInfo 
            orderType={OrderType.VENUE}
            orderId="1"
          />
        </View>

        <View className='demo-section'>
          <Text className='section-title'>使用说明</Text>
          <View className='usage-info'>
            <Text className='usage-text'>• 组件会根据orderType和orderId自动获取订单详情</Text>
            <Text className='usage-text'>• 支持课程报名和场地预约两种订单类型</Text>
            <Text className='usage-text'>• 包含加载状态、错误处理和订单状态显示</Text>
            <Text className='usage-text'>• 响应式设计，支持深色模式</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

export default PaymentDemo