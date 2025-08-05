import React, { useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { SearchBar, Card, Rate, Tag, Button, Loading } from '@nutui/nutui-react-taro'
import { Location, Phone, Clock } from '@nutui/icons-react-taro'
import Taro from '@tarojs/taro'
import { getVenueList, getPopularVenues, type Venue } from '@/api/venue'
import { useTokenValidation } from '@/utils/useTokenCheck'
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

      if (response.code === 200) {
        const newVenues = response.data.list || []
        if (pageNum === 1) {
          setVenues(newVenues)
        } else {
          setVenues(prev => [...prev, ...newVenues])
        }
        setHasMore(newVenues.length === 10)
      }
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
              url: '/pages/login/login'
            })
          }
        }
      })
      return
    }
    
    Taro.navigateTo({
      url: `/pages/venue-detail/index?id=${venue.id}`
    })
  }

  // 拨打电话
  const makePhoneCall = (phone: string) => {
    Taro.makePhoneCall({
      phoneNumber: phone
    })
  }

  useEffect(() => {
    // 获取URL参数中的gymId
    const instance = Taro.getCurrentInstance()
    const gymId = instance.router?.params?.gymId
    
    if (gymId) {
      // 如果有gymId，根据体育馆ID获取对应的场地
      fetchVenues(1, '', gymId)
    } else {
      // 如果没有gymId，获取所有场地
      fetchVenues()
    }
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
          <Card key={venue.id} className='venue-card'>
            <View className='venue-item' onClick={() => goToVenueDetail(venue)}>
              {/* 体育馆图片 */}
              <View className='venue-image'>
                <Image
                  src={venue.image || '/assets/images/default-venue.jpg'}
                  mode='aspectFill'
                  className='image'
                />
                {venue.status === 0 && (
                  <View className='status-overlay'>
                    <Text className='status-text'>暂停营业</Text>
                  </View>
                )}
              </View>

              {/* 体育馆信息 */}
              <View className='venue-info'>
                <View className='venue-header'>
                  <Text className='venue-name'>{venue.name}</Text>
                  <View className='rating-section'>
                    <Rate value={venue.rating} readonly size={12} />
                    <Text className='rating-text'>{venue.rating}</Text>
                  </View>
                </View>

                <View className='venue-address'>
                  <Location size={12} color='#999' />
                  <Text className='address-text'>{venue.address}</Text>
                </View>

                <View className='venue-time'>
                  <Clock size={12} color='#999' />
                  <Text className='time-text'>
                    营业时间: {venue.openTime} - {venue.closeTime}
                  </Text>
                </View>

                {/* 设施标签 */}
                {venue.facilities && venue.facilities.length > 0 && (
                  <View className='facilities'>
                    {venue.facilities.slice(0, 3).map((facility, index) => (
                      <Tag key={index} size='small' type='primary'>
                        {facility}
                      </Tag>
                    ))}
                    {venue.facilities.length > 3 && (
                      <Text className='more-facilities'>等{venue.facilities.length}项设施</Text>
                    )}
                  </View>
                )}

                <View className='venue-footer'>
                  <View className='price-section'>
                    <Text className='price'>¥{venue.price}</Text>
                    <Text className='price-unit'>/小时起</Text>
                  </View>
                  <View className='action-buttons'>
                    <Button
                      size='small'
                      type='default'
                      onClick={(e) => {
                        e.stopPropagation()
                        makePhoneCall(venue.phone)
                      }}
                    >
                      <Phone size={12} />
                      电话
                    </Button>
                    <Button
                      size='small'
                      type='primary'
                      onClick={(e) => {
                        e.stopPropagation()
                        goToVenueDetail(venue)
                      }}
                    >
                      预订
                    </Button>
                  </View>
                </View>
              </View>
            </View>
          </Card>
        ))}

        {/* 加载更多 */}
        {hasMore && (
          <View className='load-more' onClick={loadMore}>
            {loading ? (
              <Loading type='spinner' size={16} />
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
