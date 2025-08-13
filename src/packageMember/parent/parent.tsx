import Taro from '@tarojs/taro'
import React, {useState, useEffect} from "react";
import { View, Text } from '@tarojs/components'
import { Tabs, TabPane, Tabbar, NoticeBar, ConfigProvider } from '@nutui/nutui-react-taro'
import { Home, Message, User, Calendar, Trophy } from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import { getAnnouncements } from '@/api/announcements'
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
  const [announcements, setAnnouncements] = useState<any[]>([])
  const [noticeContent, setNoticeContent] = useState('🎉 欢迎使用体育馆家长端系统，关注孩子的运动成长！')

  // 获取公告列表
  const getAnnouncementsList = async () => {
    try {
      const res = await getAnnouncements({
        pageNum: 1,
        pageSize: 10
      })
      if (res && res.records && res.records.length > 0) {
        setAnnouncements(res.records)
        // 使用第一条公告作为滚动通知内容
        const firstAnnouncement = res.records[0]
        setNoticeContent(`📢 ${firstAnnouncement.title || firstAnnouncement.content || '最新公告'}`)
      }
    } catch (error) {
      console.error('获取公告列表失败:', error)
    }
  }

  useEffect(() => {
    getAnnouncementsList()
  }, [])

  return (
    <View className='parent-container'>
      {/* 主要内容区域 */}
      <View className='main-content'>
        {/* 根据activeTab显示不同内容 */}
        <View className='tab-content'>
              {activeTab === 'home' && (
                <View className='home-content'>
                  {/* 家长信息卡片 */}
                  <View className='parent-info-card'>
                    <View className='parent-avatar'>
                      <Text className='avatar-text'>张</Text>
                    </View>
                    <View className='parent-details'>
                      <Text className='parent-name'>张小明家长</Text>
                      <Text className='parent-phone'>手机号: 138****5678</Text>
                      <Text className='parent-level'>家长等级: 黄金会员</Text>
                    </View>
                    <View className='notification-icon'>
                      <Text className='notification-badge'>3</Text>
                    </View>
                  </View>
      <View className='notice-container'>
                    <ConfigProvider
                      theme={{
                        nutuiNoticebarBackground: 'transparent',
                        nutuiNoticebarColor: '#3768FA',
                      }}
                    >
                      <NoticeBar content={noticeContent} scrollable />
                    </ConfigProvider>
                  </View>
                  {/* 快捷功能区 */}
                  <View className='quick-actions'>
                    <View className='action-item'>
                      <View className='action-icon schedule'>
                        <Text className='icon-text'>📅</Text>
                      </View>
                      <Text className='action-text'>课程安排</Text>
                    </View>
                    <View className='action-item'>
                      <View className='action-icon progress'>
                        <Text className='icon-text'>📊</Text>
                      </View>
                      <Text className='action-text'>学习进度</Text>
                    </View>
                    <View className='action-item'>
                      <View className='action-icon attendance'>
                        <Text className='icon-text'>✅</Text>
                      </View>
                      <Text className='action-text'>考勤记录</Text>
                    </View>
                    <View className='action-item'>
                      <View className='action-icon payment'>
                        <Text className='icon-text'>💳</Text>
                      </View>
                      <Text className='action-text'>缴费记录</Text>
                    </View>
                  </View>

                  {/* 子女信息管理 */}
                  <View className='children-section'>
                    <View className='section-header'>
                      <Text className='section-title'>我的孩子</Text>
                      <Text className='section-more'>管理 </Text>
                    </View>
                    <View className='children-list'>
                      <View className='child-card'>
                        <View className='child-avatar'>
                          <Text className='child-avatar-text'>小</Text>
                        </View>
                        <View className='child-info'>
                          <Text className='child-name'>张小宝</Text>
                          <Text className='child-age'>8岁 · 游泳班</Text>
                          <Text className='child-status'>本周已上课 2/3 次</Text>
                        </View>
                        <View className='child-progress'>
                          <Text className='progress-text'>75%</Text>
                        </View>
                      </View>
                      <View className='child-card'>
                        <View className='child-avatar'>
                          <Text className='child-avatar-text'>小</Text>
                        </View>
                        <View className='child-info'>
                          <Text className='child-name'>张小美</Text>
                          <Text className='child-age'>6岁 · 舞蹈班</Text>
                          <Text className='child-status'>本周已上课 1/2 次</Text>
                        </View>
                        <View className='child-progress'>
                          <Text className='progress-text'>50%</Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* 课程进度展示 */}
                  <View className='course-progress-section'>
                    <View className='section-header'>
                      <Text className='section-title'>本周课程</Text>
                      <Text className='section-more'>查看全部 </Text>
                    </View>
                    <View className='course-list'>
                      <View className='course-item'>
                        <View className='course-icon swimming'>
                          <Text className='course-icon-text'>🏊</Text>
                        </View>
                        <View className='course-details'>
                          <Text className='course-name'>青少年游泳进阶班</Text>
                          <Text className='course-time'>今天 16:00-17:30</Text>
                          <Text className='course-coach'>教练：李教练</Text>
                        </View>
                        <View className='course-status completed'>
                          <Text className='status-text'>已完成</Text>
                        </View>
                      </View>
                      <View className='course-item'>
                        <View className='course-icon dance'>
                          <Text className='course-icon-text'>💃</Text>
                        </View>
                        <View className='course-details'>
                          <Text className='course-name'>少儿舞蹈基础班</Text>
                          <Text className='course-time'>明天 14:00-15:30</Text>
                          <Text className='course-coach'>教练：王教练</Text>
                        </View>
                        <View className='course-status upcoming'>
                          <Text className='status-text'>即将开始</Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* 通知公告 - 使用NoticeBar */}
            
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
      </View>

      {/* 底部导航栏 */}
      <Tabbar 
        value={activeTab} 
        onSwitch={(value) => setActiveTab(value)}
        fixed
      >
        <Tabbar.Item title="首页"  icon={<Home />} />
        {/* <Tabbar.Item title="课程管理" value="course" icon={<Calendar />} />
        <Tabbar.Item title="学习档案" value="archive" icon={<Message />} />
        <Tabbar.Item title="活动赛事" value="event" icon={<Trophy />} /> */}
        <Tabbar.Item title="我的" icon={<User />} />
      </Tabbar>
    </View>
  )
}

export default ParentPage
