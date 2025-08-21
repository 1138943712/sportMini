import { View, Text, ScrollView, Input } from '@tarojs/components'
import { Tag } from '@nutui/nutui-react-taro'
import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { getCourses } from '../../api/course'
import './course-list.scss'

const CourseList = () => {
  const [courses, setCourses] = useState<Course.Course[]>([])
  const [loading, setLoading] = useState(false)
  const [searchKeyword, setSearchKeyword] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    loadCourses()
  }, [])

  const loadCourses = async (page = 1, keyword = '') => {
    try {
      setLoading(true)
      const params = {

         pageNum: page,
        pageSize: 10,
        keyword: keyword
      }
      const res = await getCourses(params)
      if (res && res.records) {
        if (page === 1) {
          setCourses(res.records)
        } else {
          setCourses(prev => [...prev, ...res.records])
        }
        setHasMore(res.records.length === 10)
        setCurrentPage(page)
      }
    } catch (error) {
      console.error('获取课程列表失败:', error)
      Taro.showToast({
        title: '获取课程列表失败',
        icon: 'none'
      })
    } finally {
      setLoading(false)
    }
  }

  const onSearch = (keyword: string) => {
    setSearchKeyword(keyword)
    loadCourses(1, keyword)
  }

  const onLoadMore = () => {
    if (!loading && hasMore) {
      loadCourses(currentPage + 1, searchKeyword)
    }
  }

  const goToCourseDetail = (courseId?: number) => {
    Taro.navigateTo({
      url: `/packageCourse/course-detail/course-detail?id=${courseId}`
    })
  }

  const formatPrice = (price: number) => {
    return price ? `¥${price}` : '免费'
  }

  const formatDuration = (minutes: number) => {
    if (!minutes) return ''
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}小时${mins}分钟` : `${mins}分钟`
  }

  return (
    <View className='course-list-page'>
      <View className='header'>
        <View className='search-bar'>
          <Input
            className='search-input'
            placeholder='搜索课程名称'
            value={searchKeyword}
            onInput={(e) => setSearchKeyword(e.detail.value)}
            onConfirm={(e) => onSearch(e.detail.value)}
          />
          <View className='search-btn' onClick={() => onSearch(searchKeyword)}>
            🔍
          </View>
        </View>
      </View>

      <ScrollView
        className='course-list'
        scrollY
        onScrollToLower={onLoadMore}
        lowerThreshold={100}
      >
        {courses.map((course, index) => (
          <View
            key={course.id || index}
            className='course-card'
            onClick={() => goToCourseDetail(course.id)}
          >
            <View className='course-image'>
              <View className='course-image-placeholder'>
                🏃‍♂️
              </View>
              {course.courseLevel && (
                <View className='course-level'>{course.courseLevel}</View>
              )}
            </View>

            <View className='course-info'>
              <Text className='course-name'>{course.courseName}</Text>

              <View className='course-meta'>
                {course.courseCategory && (
                  <Text className='course-category'>{course.courseCategory}</Text>
                )}
                {course.coachName && (
                  <Text className='course-coach'>教练：{course.coachName}</Text>
                )}
              </View>

              <View className='course-details'>
                {course.location && (
                  <Text className='course-location'>📍 {course.location}</Text>
                )}
                {course.durationMinutes && (
                  <Text className='course-duration'>⏱️ {formatDuration(course.durationMinutes)}</Text>
                )}
              </View>

              <View className='course-schedule'>
                {course.scheduleTime && (
                  <Text className='schedule-time'>{course.scheduleTime}</Text>
                )}
                {course.weekdays && (
                  <Text className='weekdays'>{course.weekdays}</Text>
                )}
              </View>

              <View className='course-footer'>
                <View className='enrollment-info'>
                  {course.enrollCount !== undefined && course.capacity && (
                    <Text className='enrollment'>
                      已报名 {course.enrollCount}/{course.capacity}
                    </Text>
                  )}
                  {course.status !== undefined && (
                    <Tag
                      type={course.status === 0 ? 'success' :
                            course.status === 1 ? 'primary' :
                            course.status === 2 ? 'default' : 'danger'}
                      className={`status-tag status-${course.status}`}
                    >
                      {course.status === 0 ? '招生中' :
                       course.status === 1 ? '进行中' :
                       course.status === 2 ? '已结束' : '已取消'}
                    </Tag>
                  )}
                </View>

                <Text className='course-price'>{formatPrice(course.price)}</Text>
              </View>
            </View>
          </View>
        ))}

        {loading && (
          <View className='loading'>
            <Text>加载中...</Text>
          </View>
        )}

        {!hasMore && courses.length > 0 && (
          <View className='no-more'>
            <Text>没有更多课程了</Text>
          </View>
        )}

        {courses.length === 0 && !loading && (
          <View className='empty'>
            <Text>暂无课程</Text>
          </View>
        )}
      </ScrollView>
    </View>
  )
}

export default CourseList
