import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { Tabs, TabPane, Button, Avatar, Badge, ConfigProvider } from '@nutui/nutui-react-taro'
import { User, ArrowRight, Location } from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import useUserStore from '@/store/user'
import { Children } from '@/types/child'
import { searchChildApi } from '@/api/child'
import ChildSelectionPopup from '../ChildSelectionPopup'
import './index.scss'

interface Child {
  id: number
  name: string
  age: number
  avatar: string
  grade: string
  enrolledCourses: number
}

interface CourseCategory {
  id: number
  name: string
  icon: string
  courseCount: number
  description: string
}

interface Course {
  id: number
  name: string
  category: string
  coach: string
  time: string
  duration: string
  price: number
  capacity: number
  enrolled: number
  level: string
  description: string
  image: string
}

interface Schedule {
  id: number
  courseName: string
  date: string
  time: string
  coach: string
  location: string
  status: 'upcoming' | 'completed' | 'cancelled'
}

const CourseManagementPage = () => {
  const { endpoint } = useAppStore()
  const { userInfo } = useUserStore()
  const themeColor = endpoint?.color || '#667eea'

  const [selectedChild, setSelectedChild] = useState<Children | null>(null)
  const [showChildSelection, setShowChildSelection] = useState(false)
  const [categories, setCategories] = useState<CourseCategory[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [schedules, setSchedules] = useState<Schedule[]>([])
  const [loading, setLoading] = useState(true)

  // 获取子女列表
  const fetchChildren = async () => {
    try {
      const response = await searchChildApi({
        pageNum: 1,
        pageSize: 100
      })

      if (response) {
        const childrenList = response.records || []
        // 自动选择第一个子女
        if (childrenList.length > 0) {
          setSelectedChild(childrenList[0])
        }
      }
    } catch (error) {
      console.error('获取子女列表失败:', error)

    }
  }

  // 模拟获取课程分类
  const fetchCategories = async () => {
    const mockCategories: CourseCategory[] = [
      {
        id: 1,
        name: '篮球',
        icon: '🏀',
        courseCount: 12,
        description: '提升篮球技能，培养团队合作精神'
      },
      {
        id: 2,
        name: '游泳',
        icon: '🏊',
        courseCount: 8,
        description: '学习游泳技能，增强体质'
      },
      {
        id: 3,
        name: '足球',
        icon: '⚽',
        courseCount: 10,
        description: '足球基础训练，提升运动能力'
      },
      {
        id: 4,
        name: '羽毛球',
        icon: '🏸',
        courseCount: 6,
        description: '羽毛球技能训练，锻炼反应能力'
      }
    ]
    setCategories(mockCategories)
  }

  // 模拟获取课程列表
  const fetchCourses = async () => {
    const mockCourses: Course[] = [
      {
        id: 1,
        name: '篮球基础班',
        category: '篮球',
        coach: '张教练',
        time: '周六 14:00-16:00',
        duration: '2小时',
        price: 200,
        capacity: 20,
        enrolled: 15,
        level: '初级',
        description: '适合初学者的篮球基础训练课程',
        image: ''
      },
      {
        id: 2,
        name: '游泳提高班',
        category: '游泳',
        coach: '李教练',
        time: '周日 10:00-11:30',
        duration: '1.5小时',
        price: 250,
        capacity: 15,
        enrolled: 12,
        level: '中级',
        description: '提升游泳技能，学习多种泳姿',
        image: ''
      }
    ]
    setCourses(mockCourses)
  }

  // 模拟获取子女课表
  const fetchSchedules = async () => {
    const mockSchedules: Schedule[] = [
      {
        id: 1,
        courseName: '篮球基础班',
        date: '2024-01-20',
        time: '14:00-16:00',
        coach: '张教练',
        location: '篮球馆A',
        status: 'upcoming'
      },
      {
        id: 2,
        courseName: '游泳提高班',
        date: '2024-01-21',
        time: '10:00-11:30',
        coach: '李教练',
        location: '游泳馆',
        status: 'upcoming'
      },
      {
        id: 3,
        courseName: '篮球基础班',
        date: '2024-01-13',
        time: '14:00-16:00',
        coach: '张教练',
        location: '篮球馆A',
        status: 'completed'
      }
    ]
    setSchedules(mockSchedules)
  }

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await Promise.all([
        fetchChildren(),
        fetchCategories(),
        fetchCourses(),
        fetchSchedules()
      ])
      setLoading(false)
    }
    loadData()
  }, [])

  // 选择子女
  const handleChildSelect = (child: Children) => {
    setSelectedChild(child)
  }

  // 打开子女选择弹窗
  const handleOpenChildSelection = () => {
    setShowChildSelection(true)
  }

  // 关闭子女选择弹窗
  const handleCloseChildSelection = () => {
    setShowChildSelection(false)
  }



  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming': return '即将开始'
      case 'completed': return '已完成'
      case 'cancelled': return '已取消'
      default: return '未知'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return '#52c41a'
      case 'completed': return '#1890ff'
      case 'cancelled': return '#ff4d4f'
      default: return '#d9d9d9'
    }
  }

  // 检查登录状态
  const token = Taro.getStorageSync('token')
  if (!token || !userInfo) {
    return (
      <View className="course-management-page">
        <View className="login-required-container">
          <View className="login-prompt">
            <User size="48" color="#ccc" />
            <Text className="login-prompt-text">请先登录</Text>
            <Text className="login-prompt-desc">登录后可以查看课程管理功能</Text>
            <Button 
              type="primary" 
              className="login-btn"
              onClick={() => Taro.navigateTo({ url: '/packageUser/login/login' })}
            >
              立即登录
            </Button>
          </View>
        </View>
      </View>
    )
  }

  if (loading) {
    return (
      <View className="course-management-page">
        <View className="loading-container">
          <Text className="loading-text">加载中...</Text>
        </View>
      </View>
    )
  }

  return (
    <ConfigProvider theme={{ nutuiColorPrimary: themeColor }}>
      <View className="course-management-page">
        <View className="children-section">
          <View className="section-title">
            <User size="16" color={themeColor} />
            <Text className="title-text">选择子女</Text>
          </View>

          {/* 当前选中的子女显示 */}
          {selectedChild ? (
            <View className="selected-child-card" onClick={handleOpenChildSelection}>
              <View className="selected-child-content">
                <Avatar
                  size="large"
                  src={selectedChild.avatar}
                  className="child-avatar"
                >
                  {selectedChild.realName?.charAt(selectedChild.realName.length - 1) || '子'}
                </Avatar>
                <View className="child-info">
                  <Text className="child-name">{selectedChild.realName}</Text>
                  <Text className="child-details">
                    {selectedChild.grade && `${selectedChild.grade} · `}
                    {selectedChild.birthday && `${new Date().getFullYear() - new Date(selectedChild.birthday).getFullYear()}岁`}
                  </Text>
                  {selectedChild.schoolName && (
                    <Text className="child-school">{selectedChild.schoolName}</Text>
                  )}
                </View>
                <View className="change-child-btn">
                  <Text className="change-text">切换</Text>
                  <ArrowRight size="14" color="#999" />
                </View>
              </View>
            </View>
          ) : (
            <View className="no-child-card" onClick={handleOpenChildSelection}>
              <View className="no-child-content">
                <User size="24" color="#ccc" />
                <Text className="no-child-text">请选择子女</Text>
                <ArrowRight size="14" color="#999" />
              </View>
            </View>
          )}

          {/* 显示当前子女已报名的课程 */}
          {selectedChild && (
            <View className="enrolled-courses-section">
              <View className="section-subtitle">
                <Text className="subtitle-text">已报名课程</Text>
              </View>
              <View className="enrolled-courses-list">
                {schedules.filter(schedule => schedule.status === 'upcoming').map((schedule) => (
                  <View key={schedule.id} className="enrolled-course-card">
                    <View className="course-content">
                      <View className="course-header">
                        <Text className="course-name">{schedule.courseName}</Text>
                        <Badge
                          value={getStatusText(schedule.status)}
                          color={getStatusColor(schedule.status)}
                        />
                      </View>
                      <View className="course-info">
                        <View className="course-time">
                          <Text className="course-date">{schedule.date}</Text>
                          <Text className="course-period">{schedule.time}</Text>
                        </View>
                        <View className="course-details">
                          <View className="course-coach">
                            <User size="12" color="#666" />
                            <Text className="coach-text">{schedule.coach}</Text>
                          </View>
                          <View className="course-location">
                            <Location size="12" color="#666" />
                            <Text className="location-text">{schedule.location}</Text>
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>
                ))}
                {schedules.filter(schedule => schedule.status === 'upcoming').length === 0 && (
                  <View className="enrolled-courses-placeholder">
                    <Text className="placeholder-text">暂无已报名课程</Text>
                  </View>
                )}
              </View>
            </View>
          )}
        </View>



        {/* 子女选择弹窗 */}
        <ChildSelectionPopup
          visible={showChildSelection}
          onClose={handleCloseChildSelection}
          onSelect={handleChildSelect}
          selectedChildId={selectedChild?.id}
        />
      </View>
    </ConfigProvider>
  )
}

export default CourseManagementPage
