import React, { useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { Button, Divider, Rate, Avatar, Dialog } from '@nutui/nutui-react-taro'
import { Heart, HeartFill, ArrowLeft } from '@nutui/icons-react-taro'
import './venue-comments-list.scss'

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

// 可根据实际情况通过路由参数或全局状态传递评论数据
const mockComments: Comment[] = [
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
]

const VenueCommentsList: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>(mockComments)
  const [showImagePreview, setShowImagePreview] = useState(false)
  const [previewImages, setPreviewImages] = useState<string[]>([])
  const [previewCurrent, setPreviewCurrent] = useState('')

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
    setPreviewImages(images)
    setPreviewCurrent(current)
    setShowImagePreview(true)
  }

  // 返回上一页
  const handleBack = () => {
    Taro.navigateBack()
  }

  return (
    <View className='venue-comments-list'>
      <View className='header-bar'>
        <Button icon={<ArrowLeft size={18} /> } className='back-btn' type='default' size='small' onClick={handleBack}>
          返回
        </Button>
        <Text className='header-title'>全部评价（{comments.length}）</Text>
      </View>
      <Divider />
      <ScrollView scrollY className='comments-scroll'>
        <View className='comments-list'>
          {comments.map((comment) => (
            <View key={comment.id} className='comment-item'>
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
                <Button
                  size='mini'
                  type='default'
                  icon={<Heart size={12} />}
                  onClick={() => handleLikeComment(comment.id)}
                  className='like-btn'
                >
                  {comment.likes}
                </Button>
              </View>
              <View className='comment-content'>
                <Text className='comment-text'>{comment.content}</Text>
              </View>
              {comment.images && comment.images.length > 0 && (
                <View className='comment-images'>
                  {comment.images.map((image, index) => (
                    <Image
                      key={index}
                      src={image}
                      className='comment-image'
                      mode='aspectFill'
                      onClick={() => handlePreviewCommentImage(comment.images!, image)}
                    />
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
      <Dialog
        visible={showImagePreview}
        onClose={() => setShowImagePreview(false)}
        className='image-preview-dialog'
      >
        <View className='preview-container'>
          <Image
            src={previewCurrent}
            className='preview-image'
            mode='aspectFit'
          />
        </View>
      </Dialog>
    </View>
  )
}

export default VenueCommentsList 