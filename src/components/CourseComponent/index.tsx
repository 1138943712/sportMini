import Taro from '@tarojs/taro'
import React, { useState, useEffect } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { Grid, Image, SearchBar, Tabs, TabPane, Card, Button, Tag } from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import { getCourseList, enrollCourse, getCourses } from '@/api/course'
import { CourseCategoryConfig, CourseCategory } from '@/enums/common.enum'
import { PayType } from '@/enums/common.enum'
import useUserStore from '@/store/user'
import './index.scss'



const CourseComponent = () => {
  const { endpoint } = useAppStore()
  const { userInfo, fetchUserInfo } = useUserStore()
  const themeColor = endpoint?.color || '#29B6F6'
  
  const [activeCategory, setActiveCategory] = useState(CourseCategory.ALL)
  const [searchKeyword, setSearchKeyword] = useState('')
  const [courses, setCourses] = useState<Course.Course[]>([])
  const [loading, setLoading] = useState(false)

  // 使用enum中的课程类别配置
  const categories = CourseCategoryConfig



  // 获取课程列表
  const fetchCourses = async () => {
    setLoading(true)
    try {
      // 使用getCourseList接口获取数据
      const res = await getCourses({
        pageNum: 1,
        pageSize: 50,
        keyword: searchKeyword,
        courseCategory: activeCategory === CourseCategory.ALL ? undefined : activeCategory
      })
      
      let allCourses = []
      if (res?.records && res.records.length > 0) {
        allCourses = res.records
      } 
      
      // 如果API支持courseCategory参数，则不需要前端过滤
      // 否则根据选择的类别过滤课程
      let filteredCourses = allCourses
 
      
      setCourses(filteredCourses)
    } catch (error) {
      console.error('获取课程列表失败:', error)
      // 出错时使用模拟数据
    } finally {
      setLoading(false)
    }
  }

  // 处理搜索
  const handleSearch = (value: string) => {
    setSearchKeyword(value)
  }

  // 处理类别切换
  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId)
  }

  // 跳转到课程详情
  const navigateToCourseDetail = (courseId: number) => {
    Taro.navigateTo({
      url: `/packageCourse/course-detail/course-detail?id=${courseId}`
    })
  }

  // 报名课程
  const handleEnroll = async (course: Course.Course, e: any) => {
    e.stopPropagation()
    
    try {
      // 检查用户是否登录
      if (!userInfo) {
        Taro.showToast({ title: '请先登录', icon: 'error' })
        Taro.navigateTo({ url: '/packageUser/login/login' })
        return
      }

      const enrollData: Course.EnrollCourse = {
        courseId: course?.id || 0,
        courseName: course!.courseName || course!.name || '',
        userId: Number(userInfo.id),
        userName: userInfo.realName || userInfo.username,
        phoneNumber: userInfo.phone + '',
        userType: userInfo.userType || 1, // 默认为会员
        payAmount: course!.price || 0,
        paymentType: PayType.WECHAT,
        status: 0, // 待支付
      }

      const response = await enrollCourse(enrollData)

      Taro.showToast({ title: '报名成功！', icon: 'success' })
      // 可以跳转到支付页面或订单详情页面
      Taro.navigateTo({ url: `/packageBusiness/pay/pay?orderNo=${response.payOrderNo}&orderType=course` })

    } catch (error) {
      console.error('课程报名失败:', error)
      Taro.showToast({ title: '网络错误，请重试', icon: 'error' })
    }
  }

  // 根据课程等级获取难度标签
  const getDifficultyInfo = (courseLevel?: number) => {
    switch (courseLevel) {
      case 1:
        return { text: '初级', color: '#52c41a' }
      case 2:
        return { text: '中级', color: '#faad14' }
      case 3:
        return { text: '高级', color: '#f5222d' }
      default:
        return { text: '入门', color: themeColor }
    }
  }

  useEffect(() => {
    fetchCourses()
    // 获取用户信息
    if (!userInfo) {
      fetchUserInfo()
    }
  }, [activeCategory, searchKeyword])

  return (
    <View className='course-component'>
      {/* 搜索栏 */}
      <View className='search-container'>
        <SearchBar
          placeholder='搜索课程名称、教练等'
          value={searchKeyword}
          onChange={handleSearch}
          onSearch={handleSearch}
        />
      </View>

      {/* 课程类别 */}
      <View className='category-container'>
        <ScrollView scrollX className='category-scroll'>
          <View className='category-list'>
            {categories.map((category) => (
              <View
                key={category.id}
                className={`category-item ${
                  activeCategory === category.id ? 'active' : ''
                }`}
                onClick={() => handleCategoryChange(category.id)}
                style={{
                  backgroundColor: activeCategory === category.id ? themeColor : '#f5f5f5',
                  color: activeCategory === category.id ? '#fff' : '#333'
                }}
              >
                <Text className='category-icon'>{category.icon}</Text>
                <Text className='category-name'>{category.name}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* 课程列表 */}
      <View className='course-list'>
        {loading ? (
          <View className='loading-container'>
            <Text>加载中...</Text>
          </View>
        ) : courses.length > 0 ? (
          courses.map((course) => (
            <View
              key={course?.id}
              className='course-card'
              onClick={() => navigateToCourseDetail(course?.id || 0)}
            >
              <View className='course-card-content'>
                <View className='course-image'>
                  <Image
                    src={course.imageUrl || require('@/assets/images/sports-course.svg')}
                    mode='aspectFill'
                    className='course-img'
                  />
                  {course.courseLevel && (
                    <Tag
                      className='difficulty-tag'
                      color={getDifficultyInfo(course.courseLevel).color}
                    >
                      {getDifficultyInfo(course.courseLevel).text}
                    </Tag>
                  )}
                </View>
                
                <View className='course-info'>
                  <View className='course-header'>
                    <Text className='course-title'>{course.courseName}</Text>
                    {course.price && (
                      <Text className='course-price'>¥{course.price}</Text>
                    )}
                  </View>
                  
                  <Text className='course-desc'>
                    {course.description || '精彩课程，等你来体验'}
                  </Text>
                  
                  <View className='course-details'>
                    {course.coachName && (
                      <Text className='detail-item'>👨‍🏫 {course.coachName}</Text>
                    )}
                    {course.location && (
                      <Text className='detail-item'>📍 {course.location}</Text>
                    )}
                    {course.durationMinutes && (
                      <Text className='detail-item'>⏰ {course.durationMinutes}分钟</Text>
                    )}
                  </View>
                  
                  <View className='course-footer'>
                    <View className='student-info'>
                      {course.capacity && (
                        <Text className='student-count'>
                          已报名 {course.enrollCount || 0}/{course.capacity}
                        </Text>
                      )}
                    </View>
                    
                    <Button
                      type='primary'
                      size='small'
                      className='enroll-btn'
                      style={{ backgroundColor: themeColor }}
                      onClick={(e) => handleEnroll(course, e)}
                    >
                      立即报名
                    </Button>
                  </View>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View className='empty-container'>
            <Text className='empty-text'>暂无相关课程</Text>
            <Text className='empty-desc'>试试搜索其他关键词或选择不同类别</Text>
          </View>
        )}
      </View>
    </View>
  )
}

export default CourseComponent