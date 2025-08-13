import Taro from '@tarojs/taro'
import React,{useState} from "react";
import { View, Text } from '@tarojs/components'
import { Tabs, TabPane } from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import './group.scss'

const GroupPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#FF8A65'

  // 团体端标签页
  const tabs = [
    { title: '首页', value: 'home' },
    { title: '团体预约', value: 'booking' },
    { title: '活动管理', value: 'activity' },
    { title: '成员管理', value: 'member' },
    { title: '我的', value: 'mine' }
  ]

  const [activeTab, setActiveTab] = useState('home')

  return (
    <View className='group-container'>
      {/* 顶部自定义导航栏 */}
      <View className='custom-navbar' style={{ backgroundColor: themeColor }}>
        <Text className='nav-title'>团体端</Text>
      </View>

      {/* 标签页内容 */}
      <Tabs
        value={activeTab}
        onChange={(value) => setActiveTab(value as string)}
        activeColor={themeColor}
        className='group-tabs'
      >
        {tabs.map(tab => (
          <TabPane key={tab.value} title={tab.title} value={tab.value}>
            <View className='tab-content'>
              {activeTab === 'home' && (
                <View className='content-card'>
                  <Text className='card-title'>团体中心</Text>
                  <Text className='card-text'>管理您的团体活动</Text>
                </View>
              )}

              {activeTab === 'booking' && (
                <View className='content-card'>
                  <Text className='card-title'>团体预约</Text>
                  <Text className='card-text'>预约团体场地和服务</Text>
                </View>
              )}

              {activeTab === 'activity' && (
                <View className='content-card'>
                  <Text className='card-title'>活动管理</Text>
                  <Text className='card-text'>创建和管理团体活动</Text>
                </View>
              )}

              {activeTab === 'member' && (
                <View className='content-card'>
                  <Text className='card-title'>成员管理</Text>
                  <Text className='card-text'>管理团体成员信息</Text>
                </View>
              )}

              {activeTab === 'mine' && (
                <View className='content-card'>
                  <Text className='card-title'>我的团体</Text>
                  <Text className='card-text'>查看团体信息</Text>
                </View>
              )}
            </View>
          </TabPane>
        ))}
      </Tabs>
    </View>
  )
}

export default GroupPage
