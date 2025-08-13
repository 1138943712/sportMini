import React, { useState, useEffect } from 'react'
import { View, Text } from '@tarojs/components'
import { SearchBar, Card, Tag, Button, Loading,Image } from '@nutui/nutui-react-taro'
import { Location, Clock } from '@nutui/icons-react-taro'
import Taro from '@tarojs/taro'
import { getVenueList, type Venue } from '@/api/venue'
import { useTokenValidation } from '@/utils/useTokenCheck'
import { addBaseUrl } from '@/utils/tools'
import './index.scss'
import { getGymList } from '@/api/dept'

const VenueList: React.FC = () => {
  // 检查token状态（不强制跳转）
  const isLoggedIn = useTokenValidation()

  const [venues, setVenues] = useState<Venue[]>([])
  const [loading, setLoading] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  // 获取体育馆列表
  const fetchVenues = async (pageNum = 1, keyword = '', gymId = '') => {
    try {
      setLoading(true)
      const params: any = {
        page: pageNum,
        size: 10,
        keyword
      }

      // 如果有gymId，添加到参数中
      if (gymId) {
        params.gymId = gymId
      }

      const response = await getVenueList(params)
      console.log('API返回数据:', response)

      const newVenues = response.records || []
      // 确保数据格式正确
      const formattedVenues = newVenues.map(venue => ({
        id: venue.id,
        name: venue.name || '未命名场馆',
        deptId: venue.deptId,
        deptName: venue.deptName || '未知部门',
        description: venue.description || '',
        imagePaths: venue.imagePaths || '',
        status: venue.status || 1,
        statusName: venue.statusName || '开放',
        createBy: venue.createBy || '',
        createTime: venue.createTime || '',
        updateBy: venue.updateBy || '',
        updateTime: venue.updateTime || ''
      }))

      if (pageNum === 1) {
        setVenues(formattedVenues)
      } else {
        setVenues(prev => [...prev, ...formattedVenues])
      }
      setHasMore(newVenues.length === 10)
    } catch (error) {
      console.error('获取体育馆列表失败:', error)
      Taro.showToast({
        title: '获取数据失败',
        icon: 'error'
      })
    } finally {
      setLoading(false)
    }
  }

  // 搜索体育馆
  const handleSearch = (value: string) => {
    setSearchValue(value)
    setPage(1)
    fetchVenues(1, value)
  }

  // 加载更多
  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1
      setPage(nextPage)
      fetchVenues(nextPage, searchValue)
    }
  }

  // 跳转到体育馆详情
  const goToVenueDetail = (venue: Venue) => {
    if (!isLoggedIn) {
      // 未登录时提示用户登录
      Taro.showModal({
        title: '提示',
        content: '预订场地需要先登录，是否前往登录？',
        success: (res) => {
          if (res.confirm) {
            Taro.navigateTo({
              url: '/packageUser/login/login'
            })
          }
        }
      })
      return
    }

    Taro.navigateTo({
      url: `/packageVenue/venue-book/venue-book?id=${venue.id}`
    })
  }



  useEffect(() => {
    // 获取URL参数中的gymId
    const instance = Taro.getCurrentInstance()
    const gymId = instance.router?.params?.gymId

    // if (gymId) {
      // 如果有gymId，根据体育馆ID获取对应的场地
      fetchVenues(1, '', gymId)
    // } else {
    //   // 如果没有gymId，获取所有场地
    //   fetchVenues()
    // }
  }, [])

  return (
    <View className='venue-list'>
      {/* 搜索栏 */}
      <View className='search-section'>
        <SearchBar
          placeholder='搜索体育馆名称或地址'
          value={searchValue}
          onChange={setSearchValue}
          onSearch={handleSearch}
        />
      </View>

      {/* 体育馆列表 */}
      <View className='venue-content'>

        {venues.map((venue) => (

            <View className='venue-card' key={venue.id} onClick={() => goToVenueDetail(venue)}>
              <View className='venue-item'>
                <View className='venue-image'>
                <Image
                  src={venue.imagePaths ? addBaseUrl(venue.imagePaths) : require('@/assets/images/sports.svg')}
                  className='venue-img'
                  mode='aspectFill'
                />
                {venue.status === 0 && (
                  <View className='status-overlay'>
                    <Text className='status-text'>{venue.statusName}</Text>
                  </View>
                )}
              </View>

              {/* 体育馆信息 */}
              <View className='venue-info'>
                <View className='venue-header'>
                  <Text className='venue-name'>{venue.name}</Text>
                  <View className='status-section'>
                    {/* <Tag
                      size='small'
                      type={venue.status === 1 ? 'success' : 'danger'}
                    >
                      {venue.statusName}
                    </Tag> */}
                  </View>
                </View>

                <View className='venue-dept'>
                  <Location size={12} color='#999' />
                  <Text className='dept-text'>{venue.deptName}</Text>
                </View>

                {venue.description && (
                  <View className='venue-description'>
                    <Text className='description-text'>{venue.description}</Text>
                  </View>
                )}

                <View className='venue-footer'>
                  <View className='time-section'>
                    <Clock size={12} color='#999' />
                    <Text className='time-text'>
                      创建时间: {venue.createTime ? new Date(venue.createTime).toLocaleDateString() : '未知'}
                    </Text>
                  </View>
                  <View className='action-buttons'>
                    <Button
                      size='small'
                      type='primary'
                      onClick={(e) => {
                        e.stopPropagation()
                        goToVenueDetail(venue)
                      }}
                    >
                      查看详情
                    </Button>
                  </View>
                </View>
              </View>
              </View>
              {/* 体育馆图片 */}

            </View>
        ))}

        {/* 加载更多 */}
        {hasMore && (
          <View className='load-more' onClick={loadMore}>
            {loading ? (
              <Loading type='spinner'  />
            ) : (
              <Text>点击加载更多</Text>
            )}
          </View>
        )}

        {/* 没有更多数据 */}
        {!hasMore && venues.length > 0 && (
          <View className='no-more'>
            <Text>没有更多体育馆了</Text>
          </View>
        )}

        {/* 空状态 */}
        {!loading && venues.length === 0 && (
          <View className='empty-state'>
            <Text>暂无体育馆数据</Text>
          </View>
        )}
      </View>
    </View>
  )
}

export default VenueList
