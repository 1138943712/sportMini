// src/pages/coach/index.tsx
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { Tabs, TabPane } from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import './coach.scss'

const CoachPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#3F51B5'

  // 教练端标签页
  const tabs = [
    { title: '首页', value: 'home' },
    { title: '课程安排', value: 'schedule' },
    { title: '学员管理', value: 'student' },
    { title: '训练计划', value: 'plan' },
    { title: '我的', value: 'mine' }
  ]

  const [activeTab, setActiveTab] = useState('home')

  return (
    <View className='coach-container'>
      {/* 顶部自定义导航栏 */}
      <View className='custom-navbar' style={{ backgroundColor: themeColor }}>
        <Text className='nav-title'>教练端</Text>
      </View>

      {/* 标签页内容 */}
      <Tabs
        value={activeTab}
        onChange={(value) => setActiveTab(value as string)}
        activeColor={themeColor}
        className='coach-tabs'
      >
        {tabs.map(tab => (
          <TabPane key={tab.value} title={tab.title} value={tab.value}>
            <View className='tab-content'>
              {activeTab === 'home' && (
                <View className='content-card'>
                  <Text className='card-title'>教练中心</Text>
                  <Text className='card-text'>今日有4节课程</Text>
                </View>
              )}

              {activeTab === 'schedule' && (
                <View className='content-card'>
                  <Text className='card-title'>课程安排</Text>
                  <Text className='card-text'>管理您的课程表</Text>
                </View>
              )}

              {activeTab === 'student' && (
                <View className='content-card'>
                  <Text className='card-title'>学员管理</Text>
                  <Text className='card-text'>查看学员信息</Text>
                </View>
              )}

              {activeTab === 'plan' && (
                <View className='content-card'>
                  <Text className='card-title'>训练计划</Text>
                  <Text className='card-text'>制定训练方案</Text>
                </View>
              )}

              {activeTab === 'mine' && (
                <View className='content-card'>
                  <Text className='card-title'>我的信息</Text>
                  <Text className='card-text'>查看教练资料</Text>
                </View>
              )}
            </View>
          </TabPane>
        ))}
      </Tabs>
    </View>
  )
}

export default CoachPage
