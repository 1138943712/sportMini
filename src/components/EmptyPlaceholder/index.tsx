import React from 'react'
import { View } from '@tarojs/components'
import { Empty } from '@nutui/nutui-react-taro'
import './index.scss'

interface EmptyPlaceholderProps {
  type?: 'booking' | 'enroll' | 'venue' | 'schedule' | 'order' | 'custom'
  description?: string
  image?: string
}

const EmptyPlaceholder: React.FC<EmptyPlaceholderProps> = ({ 
  type = 'custom', 
  description, 
  image 
}) => {
  // 预定义的占位符文案
  const getDescription = () => {
    if (description) return description
    
    switch (type) {
      case 'booking':
        return '暂无预约记录'
      case 'enroll':
        return '暂无报名记录'
      case 'venue':
        return '暂无场地数据'
      case 'schedule':
        return '当前日期暂无可预订时段'
      case 'order':
        return '暂无订单记录'
      default:
        return '暂无数据'
    }
  }

  // 预定义的占位符图片
  const getImage = () => {
    if (image) return image
    
    // 可以根据不同类型返回不同的默认图片
    try {
      return require('@/assets/images/empty-placeholder.svg')
    } catch {
      return undefined
    }
  }

  return (
    <View className='empty-placeholder'>
      <Empty 
        description={getDescription()} 
        image={getImage()}
      />
    </View>
  )
}

export default EmptyPlaceholder