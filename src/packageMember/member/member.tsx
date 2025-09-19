import Taro from '@tarojs/taro'
import React, {useState,useEffect} from "react";
import { View, Text } from '@tarojs/components'
import {Tabs, TabPane, Tabbar, Grid, Image, NoticeBar, ConfigProvider} from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import { Cart, Message, Home, User, Location, Service, Star } from '@nutui/icons-react-taro'

import './member.scss'
import VipBox from "@/components/VipBox";
import BoxContainer from "@/components/BoxContainer";
import MyComponent from "@/components/MyComponent";
import CourseComponent from "@/components/CourseComponent";
import {getAnnouncements} from "@/api/announcements";
import {getCourses} from "@/api/course";
import {addBaseUrl} from "@/utils/tools";

const MemberPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#29B6F6'

  const [activeTab, setActiveTab] = useState('0')
  const [announcements, setAnnouncements] = useState<any[]>([])
  const [courses, setCourses] = useState<Course.Course[]>([])
  const [noticeContent, setNoticeContent] = useState('🎉 欢迎使用体育馆会员系统，享受专业的运动体验！')

  const gridList= [
    {
      label: '场地预约',
      icon: <Location size={24} color={themeColor} />,
      url: '/packageVenue/venue-list/index'
    },
    {
      label: '课程预约',
      icon: <Service size={24} color={themeColor} />,
      url: '/packageCourse/course-list/course-list'
    },
    // {
    //   label: '积分商城',
    //   icon: <Cart size={24} color={themeColor} />,
    //   url: '/pages/mall/index'
    // },
    {
      label: '会员充值',
      icon: <User size={24} color={themeColor} />,
      url: '/packageMember/member-recharge/member-recharge'

    }
  ]
  const handleMore = () => {
    console.log(222)
  }

  const handleCourseMore = () => {
    Taro.navigateTo({
      url: '/packageCourse/course-list/course-list'
    })
  }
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
  const getCoursesList = async () => {
    try {
      const res = await getCourses({
        pageNum: 1,
        pageSize: 10,
        keyword: ''
      })
      if (res?.records) {
        setCourses(res.records)
      }
    } catch (error) {
      console.error('获取课程列表失败:', error)
    }
  }
  useEffect(() => {
    getAnnouncementsList()
    getCoursesList()
  }, [])
  return (
    <View className='memberContainer'>
      {activeTab === '0' && (
        <View>
          {/* 体育馆选择按钮 - 右上角 */}
          <View className='gym-selector'>
            <View
              className='gym-selector-btn'
              onClick={() => Taro.navigateTo({ url: '/pages/gym-list/index' })}
            >
              <Home size={20} color={themeColor} />
              <Text className='gym-selector-text'>选择体育馆</Text>
            </View>
          </View>

          <VipBox />

          <View className='grid-container'>
            <Grid gap={8}>
              {gridList.map((item, index) => (
                <Grid.Item key={index} onClick={() => Taro.navigateTo({ url: item.url })}>
                  <View className='grid-item-content'>
                    {item.icon}
                    <Text className='grid-item-text'>{item.label}</Text>
                  </View>
                </Grid.Item>
              ))}
            </Grid>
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

          <View className='box-container'>
            <BoxContainer  contentStyle={{}} title='热门活动' onMoreClick={handleMore}>
              <View className='box-content'>
                暂无热门活动，敬请期待...
              </View>
            </BoxContainer>
          </View>

          <View className='box-container'>
            <BoxContainer title='热门课程' onMoreClick={handleCourseMore} contentStyle={{}}>
              <View >
                {courses.length > 0 ? (
                  courses.slice(0, 3).map((course, index) => (
                    <View key={index} className='course-item' onClick={() => Taro.navigateTo({ url: `/packageCourse/course-detail/course-detail?id=${course.id}` })}>

                      <View className='course-image'>
                          <Image src={ course.courseImage? addBaseUrl(course.courseImage): require('@/assets/images/sports-course.svg')} mode='aspectFill' />

                      </View>
                      <View className='course-content'>
                        <Text className='course-name'>{course.courseName || course.name}</Text>
                        <Text className='course-desc'>
                          {course.description || course.desc ||
                           (course.location ? `上课地点：${course.location}` : '') ||
                           (course.coachName ? `教练：${course.coachName}` : '') ||
                           '精彩课程，等你来体验'}
                        </Text>
                        {course.price && (
                          <Text className='course-price'>¥{course.price}</Text>
                        )}
                      </View>
                    </View>
                  ))
                ) : (
                  <Text>暂无热门课程，敬请期待...</Text>
                )}
              </View>
            </BoxContainer>
          </View>
        </View>
      )}

      {activeTab === '1' && (
        <CourseComponent />
      )}

      {activeTab === '2' && (
        <MyComponent />
      )}

      <Tabbar fixed value={Number(activeTab)} onSwitch={(value) => setActiveTab(String(value))}>
        <Tabbar.Item title="首页" icon={<Home />} />
        <Tabbar.Item title="课程" icon={<Star />} />
        <Tabbar.Item title="我的" icon={<User />} />
      </Tabbar>
    </View>
  )
}

export default MemberPage
