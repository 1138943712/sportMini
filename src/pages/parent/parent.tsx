import Taro from '@tarojs/taro'
import React, {useState} from "react";
import { View, Text } from '@tarojs/components'
import { Tabs, TabPane } from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import './parent.scss'

const ParentPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#FFB74D'

  // 家长端标签页
  const tabs = [
    { title: '首页', value: 'home' },
    { title: '课程管理', value: 'course' },
    { title: '学习档案', value: 'archive' },
    { title: '活动赛事', value: 'event' },
    { title: '我的', value: 'mine' }
  ]

  const [activeTab, setActiveTab] = useState('home')

  return (
    <View className='parent-container'>
      {/* 顶部自定义导航栏 */}
      <View className='custom-navbar' style={{ backgroundColor: themeColor }}>
        <Text className='nav-title'>家长端</Text>
      </View>

      {/* 标签页内容 */}
      <Tabs
        value={activeTab}
        onChange={(value) => setActiveTab(value as string)}
        activeColor={themeColor}
        className='parent-tabs'
      >
        {tabs.map(tab => (
          <TabPane key={tab.value} title={tab.title} value={tab.value}>
            <View className='tab-content'>
              {activeTab === 'home' && (
                <View className='content-card'>
                  <Text className='card-title'>家长中心</Text>
                  <Text className='card-text'>您有3个课程提醒</Text>
                </View>
              )}

              {activeTab === 'course' && (
                <View className='content-card'>
                  <Text className='card-title'>课程管理</Text>
                  <Text className='card-text'>查看孩子课程安排</Text>
                </View>
              )}

              {activeTab === 'archive' && (
                <View className='content-card'>
                  <Text className='card-title'>学习档案</Text>
                  <Text className='card-text'>查看孩子学习进度</Text>
                </View>
              )}

              {activeTab === 'event' && (
                <View className='content-card'>
                  <Text className='card-title'>活动赛事</Text>
                  <Text className='card-text'>参与精彩活动</Text>
                </View>
              )}

              {activeTab === 'mine' && (
                <View className='content-card'>
                  <Text className='card-title'>我的信息</Text>
                  <Text className='card-text'>管理家长账户</Text>
                </View>
              )}
            </View>
          </TabPane>
        ))}
      </Tabs>
    </View>
  )
}

export default ParentPage
