import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, ScrollView, Input, Textarea } from '@tarojs/components'
import {
  Button,
  Cell,
  CellGroup,
  Divider,
  Tag,
  Rate,
  Dialog,
  Avatar,
  Popup
} from '@nutui/nutui-react-taro'
import {
  Location,
  Phone,
  Clock,
  Star,
  Eye,
  Heart,
  Message,
  Close,
  HeartFill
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

interface Comment {
  id: string
  userId: string
  userName: string
  userAvatar: string
  rating: number
  content: string
  images?: string[]
  createTime: string
  likes: number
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

  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      userId: 'user1',
      userName: '张三',
      userAvatar: 'https://via.placeholder.com/80x80/4A90E2/FFFFFF?text=张',
      rating: 5,
      content: '场馆环境很好，设施齐全，教练专业，强烈推荐！场地宽敞明亮，设备维护得很好，工作人员服务态度也很棒。每次来这里运动都很享受，特别是篮球场的地板质量很好，打球很舒服。',
      images: ['https://via.placeholder.com/150x150/4A90E2/FFFFFF?text=评论图1'],
      createTime: '2024-01-15 14:30',
      likes: 12
    },
    {
      id: '2',
      userId: 'user2',
      userName: '李四',
      userAvatar: 'https://via.placeholder.com/80x80/50C878/FFFFFF?text=李',
      rating: 4,
      content: '价格合理，场地宽敞，停车方便，就是周末人比较多。整体来说性价比很高，设施维护得不错，卫生状况也很好。建议提前预约，特别是周末和节假日。',
      createTime: '2024-01-14 16:20',
      likes: 8
    },
    {
      id: '3',
      userId: 'user3',
      userName: '王五',
      userAvatar: 'https://via.placeholder.com/80x80/FF6B6B/FFFFFF?text=王',
      rating: 5,
      content: '第一次来，体验很棒！前台服务态度很好，场地干净整洁。教练很专业，指导很到位，让我学到了很多。场馆的通风系统很好，运动时不会感觉闷热。',
      images: [
        'https://via.placeholder.com/150x150/FF6B6B/FFFFFF?text=评论图1',
        'https://via.placeholder.com/150x150/FFD93D/FFFFFF?text=评论图2'
      ],
      createTime: '2024-01-13 10:15',
      likes: 15
    },
    {
      id: '4',
      userId: 'user4',
      userName: '赵六',
      userAvatar: 'https://via.placeholder.com/80x80/6C5CE7/FFFFFF?text=赵',
      rating: 4,
      content: '场馆位置便利，交通方便，设施齐全。羽毛球场地很好，网高标准，地面防滑处理到位。更衣室和淋浴设施也很干净，整体体验不错。',
      createTime: '2024-01-12 19:45',
      likes: 6
    },
    {
      id: '5',
      userId: 'user5',
      userName: '钱七',
      userAvatar: 'https://via.placeholder.com/80x80/FDCB6E/FFFFFF?text=钱',
      rating: 5,
      content: '非常棒的体育中心！乒乓球台质量很好，球网高度标准，地面平整。教练水平很高，教学经验丰富。休息区也很舒适，有免费的饮用水提供。',
      images: ['https://via.placeholder.com/150x150/FDCB6E/FFFFFF?text=评论图1'],
      createTime: '2024-01-11 15:20',
      likes: 9
    }
  ])

  const [showImagePreview, setShowImagePreview] = useState(false)
  const [previewIndex, setPreviewIndex] = useState(0)
  const [showCommentPopup, setShowCommentPopup] = useState(false)
  const [newComment, setNewComment] = useState({
    rating: 5,
    content: '',
    images: [] as string[]
  })
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set())
  const [showAllComments, setShowAllComments] = useState(false)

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

  // 提交评论
  const handleSubmitComment = () => {
    if (!newComment.content.trim()) {
      Taro.showToast({
        title: '请输入评论内容',
        icon: 'none'
      })
      return
    }

    const comment: Comment = {
      id: Date.now().toString(),
      userId: 'currentUser',
      userName: '我',
      userAvatar: 'https://via.placeholder.com/80x80/007AFF/FFFFFF?text=我',
      rating: newComment.rating,
      content: newComment.content,
      images: newComment.images,
      createTime: new Date().toLocaleString(),
      likes: 0
    }

    setComments(prev => [comment, ...prev])
    setNewComment({ rating: 5, content: '', images: [] })
    setShowCommentPopup(false)

    Taro.showToast({
      title: '评论成功',
      icon: 'success'
    })
  }

  // 点赞评论
  const handleLikeComment = (commentId: string) => {
    setComments(prev => 
      prev.map(comment => 
        comment.id === commentId 
          ? { ...comment, likes: comment.likes + 1 }
          : comment
      )
    )
  }

  // 预览评论图片
  const handlePreviewCommentImage = (images: string[], current: string) => {
    Taro.previewImage({
      current,
      urls: images
    })
  }

  // 展开/收起评论
  const handleToggleComment = (commentId: string) => {
    setExpandedComments(prev => {
      const newSet = new Set(prev)
      if (newSet.has(commentId)) {
        newSet.delete(commentId)
      } else {
        newSet.add(commentId)
      }
      return newSet
    })
  }

  // 切换显示所有评论
  const handleToggleAllComments = () => {
    setShowAllComments(!showAllComments)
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
                icon={venueInfo.isFavorite ? <HeartFill color='#FF4500'/> : <Heart/>}
              >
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

        {/* 评论区域 */}
        <View className='comments-section'>
          <View className='section-header'>
            <View className='section-title'>
              <Text className='title-text'>用户评价</Text>
              <Text className='comment-count'>({comments.length})</Text>
            </View>
            <Button
              size='small'
              type='primary'
              onClick={() => setShowCommentPopup(true)}
              className='add-comment-btn'
            >
              <Message size={14} />
              写评价
            </Button>
          </View>
          
          <View className='comments-list'>
            {(showAllComments ? comments : comments.slice(0, 3)).map((comment) => (
              <View 
                key={comment.id} 
                className='comment-item'
                onClick={() => handleToggleComment(comment.id)}
              >
                <View className='comment-header'>
                  <View className='user-info'>
                    <Avatar src={comment.userAvatar} size='small' />
                    <View className='user-details'>
                      <Text className='user-name'>{comment.userName}</Text>
                      <View className='comment-rating'>
                        <Rate value={comment.rating} readOnly />
                        <Text className='comment-time'>{comment.createTime}</Text>
                      </View>
                    </View>
                  </View>
                  <View className='comment-actions'>
                    <Button
                      size='mini'
                      type='default'
                      onClick={(e) => {
                        e.stopPropagation()
                        handleLikeComment(comment.id)
                      }}
                      className='like-btn'
                    >
                      <Heart size={12} />
                      {comment.likes}
                    </Button>
                    <View className='expand-indicator'>
                      <Text className='expand-text'>
                        {expandedComments.has(comment.id) ? '收起' : '展开'}
                      </Text>
                    </View>
                  </View>
                </View>
                
                <View className={`comment-content ${expandedComments.has(comment.id) ? 'expanded' : ''}`}>
                  <Text className='comment-text'>{comment.content}</Text>
                </View>
                
                {comment.images && comment.images.length > 0 && (
                  <View className={`comment-images ${expandedComments.has(comment.id) ? 'expanded' : ''}`}>
                    {comment.images.map((image, index) => (
                      <Image
                        key={index}
                        src={image}
                        className='comment-image'
                        mode='aspectFill'
                        onClick={(e) => {
                          e.stopPropagation()
                          handlePreviewCommentImage(comment.images!, image)
                        }}
                      />
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>

          {comments.length > 3 && (
            <View className='comments-footer'>
              <Button
                size='small'
                type='default'
                onClick={handleToggleAllComments}
                className='toggle-comments-btn'
              >
                {showAllComments ? '收起评价' : `查看全部${comments.length}条评价`}
              </Button>
            </View>
          )}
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

      {/* 评论弹窗 */}
      <Popup
        visible={showCommentPopup}
        position='bottom'
        onClose={() => setShowCommentPopup(false)}
        className='comment-popup'
      >
        <View className='comment-form'>
          <View className='popup-header'>
            <Text className='popup-title'>写评价</Text>
            <Button
              size='mini'
              type='default'
              onClick={() => setShowCommentPopup(false)}
              className='close-btn'
            >
              <Close size={16} />
            </Button>
          </View>
          
          <View className='rating-section'>
            <Text className='rating-label'>评分</Text>
            <Rate 
              value={newComment.rating} 
              onChange={(value) => setNewComment(prev => ({ ...prev, rating: value }))}
            />
          </View>
          
          <View className='content-section'>
            <Text className='content-label'>评价内容</Text>
            <Textarea
              value={newComment.content}
              onInput={(e) => setNewComment(prev => ({ ...prev, content: e.detail.value }))}
              placeholder='请分享您的使用体验...'
              className='comment-textarea'
              maxlength={500}
              showCount
            />
          </View>
          
          <View className='form-actions'>
            <Button
              type='primary'
              size='large'
              onClick={handleSubmitComment}
              className='submit-btn'
            >
              <Star size={16} />
              提交评价
            </Button>
          </View>
        </View>
      </Popup>
    </View>
  )
}

export default VenueDetail
