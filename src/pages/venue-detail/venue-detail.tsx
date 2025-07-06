import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { 
  Button, 
  Cell, 
  CellGroup, 
  Divider, 
  Tag,
  Rate,
  Dialog
} from '@nutui/nutui-react-taro'
import { 
  Location, 
  Phone, 
  Clock, 
  Star,
  Eye,
  Heart
} from '@nutui/icons-react-taro'
import './venue-detail.scss'

interface VenueInfo {
  id: string
  name: string
  address: string
  phone: string
  rating: number
  reviewCount: number
  businessHours: string
  description: string
  mainImage: string
  images: string[]
  facilities: Array<{
    name: string
    icon: string
    available: boolean
  }>
  manualUrl?: string
  isFavorite: boolean
}

const VenueDetail: React.FC = () => {
  const [venueInfo, setVenueInfo] = useState<VenueInfo>({
    id: '1',
    name: '星光体育中心',
    address: '北京市朝阳区建国路88号星光大厦',
    phone: '010-88888888',
    rating: 4.5,
    reviewCount: 128,
    businessHours: '周一至周日 06:00-22:00',
    description: '星光体育中心是一家综合性体育场馆，提供篮球、羽毛球、乒乓球等多种运动项目。场馆设施完善，环境优雅，是您运动健身的理想选择。',
    mainImage: 'https://via.placeholder.com/750x400/4A90E2/FFFFFF?text=场馆主图',
    images: [
      'https://via.placeholder.com/200x200/4A90E2/FFFFFF?text=场馆照片1',
      'https://via.placeholder.com/200x200/50C878/FFFFFF?text=场馆照片2',
      'https://via.placeholder.com/200x200/FF6B6B/FFFFFF?text=场馆照片3',
      'https://via.placeholder.com/200x200/FFD93D/FFFFFF?text=场馆照片4',
      'https://via.placeholder.com/200x200/6C5CE7/FFFFFF?text=场馆照片5',
      'https://via.placeholder.com/200x200/FDCB6E/FFFFFF?text=场馆照片6'
    ],
    facilities: [
      { name: '篮球场', icon: '🏀', available: true },
      { name: '羽毛球场', icon: '🏸', available: true },
      { name: '乒乓球台', icon: '🏓', available: true },
      { name: '健身房', icon: '💪', available: true },
      { name: '游泳池', icon: '🏊', available: false },
      { name: '停车场', icon: '🅿️', available: true },
      { name: '淋浴间', icon: '🚿', available: true },
      { name: '休息区', icon: '🛋️', available: true }
    ],
    manualUrl: 'https://example.com/venue-manual.pdf',
    isFavorite: false
  })

  const [showImagePreview, setShowImagePreview] = useState(false)
  const [previewIndex, setPreviewIndex] = useState(0)

  useEffect(() => {
    // 获取场馆详情数据
    const venueId = Taro.getCurrentInstance().router?.params?.id
    if (venueId) {
      // TODO: 调用API获取场馆详情
      console.log('获取场馆ID:', venueId)
    }
  }, [])

  // 拨打电话
  const handleCall = () => {
    Taro.makePhoneCall({
      phoneNumber: venueInfo.phone,
      success: () => {
        console.log('拨打电话成功')
      },
      fail: (err) => {
        console.error('拨打电话失败:', err)
        Taro.showToast({
          title: '拨打电话失败',
          icon: 'none'
        })
      }
    })
  }

  // 导航到场馆
  const handleNavigate = () => {
    // TODO: 根据实际地址进行导航
    Taro.showToast({
      title: '正在开发导航功能',
      icon: 'none'
    })
  }

  // 下载手册
  const handleDownloadManual = () => {
    if (venueInfo.manualUrl) {
      Taro.showLoading({ title: '下载中...' })
      // TODO: 实现文件下载逻辑
      setTimeout(() => {
        Taro.hideLoading()
        Taro.showToast({
          title: '下载成功',
          icon: 'success'
        })
      }, 2000)
    } else {
      Taro.showToast({
        title: '暂无手册',
        icon: 'none'
      })
    }
  }

  // 收藏/取消收藏
  const handleToggleFavorite = () => {
    setVenueInfo(prev => ({
      ...prev,
      isFavorite: !prev.isFavorite
    }))
    
    Taro.showToast({
      title: venueInfo.isFavorite ? '已取消收藏' : '已收藏',
      icon: 'success'
    })
  }

  // 预览图片
  const handlePreviewImage = (index: number) => {
    setPreviewIndex(index)
    setShowImagePreview(true)
  }

  // 查看所有图片
  const handleViewAllImages = () => {
    Taro.previewImage({
      current: venueInfo.mainImage,
      urls: [venueInfo.mainImage, ...venueInfo.images]
    })
  }

  return (
    <View className='venue-detail'>
      <ScrollView scrollY className='venue-scroll'>
        {/* 主图区域 */}
        <View className='main-image-section'>
          <Image 
            src={venueInfo.mainImage} 
            className='main-image'
            mode='aspectFill'
            onClick={() => handlePreviewImage(0)}
          />
          <View className='image-overlay'>
            <View className='venue-basic-info'>
              <Text className='venue-name'>{venueInfo.name}</Text>
              <View className='venue-rating'>
                <Rate value={venueInfo.rating} readOnly />
                <Text className='rating-text'>{venueInfo.rating}</Text>
                <Text className='review-count'>({venueInfo.reviewCount}条评价)</Text>
              </View>
            </View>
            <View className='action-buttons'>
              <Button 
                size='small' 
                type={venueInfo.isFavorite ? 'primary' : 'default'}
                onClick={handleToggleFavorite}
                className='favorite-btn'
              >
                <Heart size={16} />
                {venueInfo.isFavorite ? '已收藏' : '收藏'}
              </Button>
            </View>
          </View>
        </View>

        {/* 基本信息 */}
        <View className='info-section'>
          <CellGroup>
            <Cell 
              title='地址' 
              description={venueInfo.address}
              onClick={handleNavigate}
              className='clickable-cell'
            >
              <Location size={16} />
            </Cell>
            <Cell 
              title='联系电话' 
              description={venueInfo.phone}
              onClick={handleCall}
              className='clickable-cell'
            >
              <Phone size={16} />
            </Cell>
            <Cell 
              title='营业时间' 
              description={venueInfo.businessHours}
            >
              <Clock size={16} />
            </Cell>
          </CellGroup>
        </View>

        <Divider />

        {/* 场馆介绍 */}
        <View className='description-section'>
          <View className='section-title'>
            <Text className='title-text'>场馆介绍</Text>
          </View>
          <View className='description-content'>
            <Text className='description-text'>{venueInfo.description}</Text>
          </View>
        </View>

        <Divider />

        {/* 场馆设施 */}
        <View className='facilities-section'>
          <View className='section-title'>
            <Text className='title-text'>场馆设施</Text>
          </View>
          <View className='facilities-grid'>
            {venueInfo.facilities.map((facility, index) => (
              <View key={index} className='facility-item'>
                <View className='facility-icon'>
                  <Text className='emoji'>{facility.icon}</Text>
                </View>
                <Text className='facility-name'>{facility.name}</Text>
                <Tag 
                  type={facility.available ? 'primary' : 'default'}
                >
                  {facility.available ? '可用' : '维护中'}
                </Tag>
              </View>
            ))}
          </View>
        </View>

        <Divider />

        {/* 场馆照片 */}
        <View className='photos-section'>
          <View className='section-header'>
            <View className='section-title'>
              <Text className='title-text'>场馆照片</Text>
            </View>
            <Button 
              size='small' 
              type='default'
              onClick={handleViewAllImages}
              className='view-all-btn'
            >
              查看全部
              <Eye size={14} />
            </Button>
          </View>
          <ScrollView scrollX className='photos-scroll'>
            <View className='photos-container'>
              {venueInfo.images.map((image, index) => (
                <Image 
                  key={index}
                  src={image} 
                  className='venue-photo'
                  mode='aspectFill'
                  onClick={() => handlePreviewImage(index + 1)}
                />
              ))}
            </View>
          </ScrollView>
        </View>

        <Divider />

        {/* 操作按钮 */}
        <View className='action-section'>
          <View className='action-buttons-container'>
            <Button 
              type='primary' 
              size='large'
              onClick={handleCall}
              className='call-btn'
            >
              <Phone size={16} />
              立即预约
            </Button>
            {venueInfo.manualUrl && (
              <Button 
                type='default' 
                size='large'
                onClick={handleDownloadManual}
                className='manual-btn'
              >
                <Star size={16} />
                下载手册
              </Button>
            )}
          </View>
        </View>
      </ScrollView>

      {/* 图片预览弹窗 */}
      <Dialog 
        visible={showImagePreview}
        onClose={() => setShowImagePreview(false)}
        className='image-preview-dialog'
      >
        <View className='preview-container'>
          <Image 
            src={previewIndex === 0 ? venueInfo.mainImage : venueInfo.images[previewIndex - 1]}
            className='preview-image'
            mode='aspectFit'
          />
        </View>
      </Dialog>
    </View>
  )
}

export default VenueDetail 