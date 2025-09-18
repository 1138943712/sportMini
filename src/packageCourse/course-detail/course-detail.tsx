import React, { useState, useEffect } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { Button } from '@nutui/nutui-react-taro'
import { Heart, HeartFill, ArrowLeft, User } from '@nutui/icons-react-taro'
import Taro, { useRouter } from '@tarojs/taro'
import { getCourseDetail, enrollCourse } from '@/api/course'
import useUserStore from '@/store/user'
import './course-detail.scss'
import {PayType} from '@/enums/common.enum'
import {signInCourse} from '@/api/course'
import {formatDate} from "@/utils/date";



const CourseDetail: React.FC = () => {
  const router = useRouter()
  const { userInfo, fetchUserInfo } = useUserStore()
  const [course, setCourse] = useState<Course.Course | null>(null)
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)
  const [favorite, setFavorite] = useState(false)
  const [followed, setFollowed] = useState(false)
  const [isBuy,setIsBuy] = useState(false)

  // 获取课程详情
  const loadCourseDetail = async () => {
    try {
      const courseId = router.params.id
      if (!courseId) {
        Taro.showToast({ title: '课程ID不存在', icon: 'error' })
        return
      }

      setLoading(true)
      const response = await getCourseDetail({ id: Number(courseId) })
        setCourse(response)
        setFavorite(response.isFavorite || false)
        setFollowed(response.coach?.followed || false)


    } catch (error) {
      console.error('获取课程详情失败:', error)
      Taro.showToast({ title: error.msg, icon: 'error' })
    } finally {
      setLoading(false)
    }
  }

  // 课程报名
  const handleEnrollCourse = async () => {
    try {
      // 检查用户是否登录
      if (!userInfo) {
        Taro.showToast({ title: '请先登录', icon: 'error' })
        Taro.navigateTo({ url: '/packageUser/login/login' })
        return
      }

      // 检查课程状态
      // if (course?.status !== 0) {
      //   Taro.showToast({
      //     title: course?.status === 1 ? '课程已开始，无法报名' :
      //            course?.status === 2 ? '课程已结束' : '课程已取消',
      //     icon: 'error'
      //   })
      //   return
      // }

      // 检查必要的用户信息
      // if (!userInfo.phone) {
      //   Taro.showToast({ title: '用户手机号不存在，请完善个人信息', icon: 'error' })
      //   return
      // }

      setEnrolling(true)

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
    } finally {
      setEnrolling(false)
    }
  }
  // 签到
  const handleCheckoutCourse =  () => {
    const postData = {
      id: Number(router.params.checkId),
      courseId: course?.id || 0,
      userName:course?.name,
      userId: Number(userInfo?.id || 0),
      courseName: course?.courseName,
      attendanceTime: formatDate(new Date()),
      attendanceType: 1,
      userType: 1

    }
    signInCourse(postData).then(res => {
      Taro.showToast({ title: '签到成功', icon: 'success' })
      console.log(res)
    })
  }

  useEffect(() => {
    loadCourseDetail()
    const checkId = router.params.checkId
    if (checkId) {
      setIsBuy(true)
    }else {
      setIsBuy(false)
    }
    // 获取用户信息
    if (!userInfo) {
      fetchUserInfo()
    }
  }, [])

  if (loading) {
    return (
      <View className='course-detail'>
        <View className='loading'>加载中...</View>
      </View>
    )
  }

  if (!course) {
    return (
      <View className='course-detail'>
        <View className='error'>课程不存在</View>
      </View>
    )
  }

  return (
    <View className='course-detail'>
      {/* 顶部卡片 */}
      <View className='cd-top-card'>
        <View className='cd-top-bar'>
          <View className='cd-fav-btn' onClick={() => setFavorite(f => !f)}>
            {favorite ? <HeartFill size={32} color='#ffb800' /> : <Heart size={32} />}
          </View>
        </View>
        <View className='cd-title'>{course.courseName || course.name}</View>
        <View className='cd-rating-row'>
          <Text className='cd-category'>课程类别：{course.courseCategory}</Text>
        </View>
        <View className='cd-meta-row'>
          <Text className='cd-meta'><User size={18} /> {course.durationMinutes || 0}分钟/节</Text>
          <Text className='cd-meta'>已报名{course.enrollCount || 0}人</Text>
        </View>
      </View>

      {/* 课程费用卡片 */}
      <View className='cd-fee-card'>
        <View className='cd-fee-main'>
          <Text className='cd-fee-price'>￥{course.price || 0}/节</Text>
        </View>
      </View>

      {/* 教练卡片 */}
      <View className='cd-coach-card'>
        <View className='cd-coach-avatar'>
          {course.coaches && course.coaches.length > 0 && course.coaches[0].avatar ? (
            <Image src={course.coaches[0].avatar} mode='aspectFill' />
          ) : (
            <User size={48} color='#ccc' />
          )}
        </View>
        <View className='cd-coach-info'>
          <Text className='cd-coach-name'>{course.coachName || '未知教练'}</Text>
          <Text className='cd-coach-title'>专业教练</Text>
        </View>
        <Button
          className='cd-coach-follow-btn'
          type={followed ? 'default' : 'primary'}
          size='small'
          onClick={() => setFollowed(f => !f)}
        >{followed ? '已关注' : '关注'}</Button>
      </View>

      {/* 课程安排 */}
      <View className='cd-section'>
        <View className='cd-section-title'>课程安排</View>
        <ScrollView scrollX className='cd-schedule-scroll'>
          <View className='cd-schedule-list'>
            {course.scheduleTime && (
              <View className='cd-schedule-item active'>
                <Text className='cd-schedule-day'>{course.weekdays || '待定'}</Text>
                <Text className='cd-schedule-time'>{course.scheduleTime}</Text>
              </View>
            )}
            {course.sessionStartTime && course.sessionEndTime && (
              <View className='cd-schedule-item'>
                <Text className='cd-schedule-day'>上课时间</Text>
                <Text className='cd-schedule-time'>{course.sessionStartTime} - {course.sessionEndTime}</Text>
              </View>
            )}
          </View>
        </ScrollView>
      </View>

      {/* 课程详情 */}
      <View className='cd-section'>
        <View className='cd-section-title'>课程详情</View>
        <Text className='cd-desc'>{course.description || course.desc || '暂无课程详情'}</Text>
        <View className='cd-course-info'>
          {course.location && (
            <Text className='cd-info-item'>📍 上课地点：{course.location}</Text>
          )}
          {course.capacity && (
            <Text className='cd-info-item'>👥 课程容量：{course.capacity}人</Text>
          )}
          {course.totalSessions && (
            <Text className='cd-info-item'>📚 总课时：{course.totalSessions}节</Text>
          )}
          {course.courseLevel !== undefined && (
            <Text className='cd-info-item'>⭐ 课程等级：{course.courseLevel === 1 ? '初级' : course.courseLevel === 2 ? '中级' : '高级'}</Text>
          )}
        </View>
      </View>

      {/* 课程状态 */}
      <View className='cd-section'>
        <View className='cd-section-title'>课程状态</View>
        <View className='cd-status-info'>
          <Text className='cd-status-text'>
            {course.status === 0 ? '📅 未开始' :
             course.status === 1 ? '🏃‍♂️ 进行中' :
             course.status === 2 ? '✅ 已结束' : '❌ 已取消'}
          </Text>
          {course.progress !== undefined && (
            <Text className='cd-progress'>课程进度：{course.progress}%</Text>
          )}
        </View>
      </View>

      {/* 底部预约按钮 */}
      <View className='cd-bottom-bar'>
        {
          isBuy?<Button
            className='cd-book-btn'
            type='primary'
            block
            onClick={handleCheckoutCourse}
          >
            <User size={18} style={{ marginRight: 8 }} />
            签到

          </Button> :  <Button
            className='cd-book-btn'
            type='primary'
            block
            loading={enrolling}
            onClick={handleEnrollCourse}
          >
            <User size={18} style={{ marginRight: 8 }} />
            {enrolling ? '报名中...' : '立即预约'}
          </Button>
        }
      </View>
    </View>
  )
}

export default CourseDetail
