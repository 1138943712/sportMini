import Taro from '@tarojs/taro'
import React,{useState} from "react";
import { View, Text } from '@tarojs/components'
import { Tabs, TabPane } from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import './staff.scss'

const StaffPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#2196F3'

  // 员工端标签页
  const tabs = [
    { title: '首页', value: 'home' },
    { title: '员工管理', value: 'manage' },
    { title: '服务记录', value: 'record' },
    { title: '排班', value: 'schedule' },
    { title: '我的', value: 'mine' }
  ]

  const [activeTab, setActiveTab] = useState('home')

  return (
    <View className='staff-container'>
      {/* 顶部自定义导航栏 */}
      <View className='custom-navbar' style={{ backgroundColor: themeColor }}>
        <Text className='nav-title'>员工端</Text>
      </View>

      {/* 标签页内容 */}
      <Tabs
        value={activeTab}
        onChange={(value) => setActiveTab(value as string)}
        activeColor={themeColor}
        className='staff-tabs'
      >
        {tabs.map(tab => (
          <TabPane key={tab.value} title={tab.title} value={tab.value}>
            <View className='tab-content'>
              {activeTab === 'home' && (
                <View className='content-card'>
                  <Text className='card-title'>员工中心</Text>
                  <Text className='card-text'>今日有5个预约</Text>
                </View>
              )}

              {activeTab === 'manage' && (
                <View className='content-card'>
                  <Text className='card-title'>员工管理</Text>
                  <Text className='card-text'>管理员工信息</Text>
                </View>
              )}

              {activeTab === 'record' && (
                <View className='content-card'>
                  <Text className='card-title'>服务记录</Text>
                  <Text className='card-text'>查看服务历史</Text>
                </View>
              )}

              {activeTab === 'schedule' && (
                <View className='content-card'>
                  <Text className='card-title'>排班管理</Text>
                  <Text className='card-text'>安排员工工作</Text>
                </View>
              )}

              {activeTab === 'mine' && (
                <View className='content-card'>
                  <Text className='card-title'>我的信息</Text>
                  <Text className='card-text'>查看个人资料</Text>
                </View>
              )}
            </View>
          </TabPane>
        ))}
      </Tabs>
    </View>
  )
}

export default StaffPage
