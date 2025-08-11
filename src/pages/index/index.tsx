import React from 'react'
import Taro from '@tarojs/taro'
import { View, Button } from '@tarojs/components'
import CustomForm from '@/components/cusForm'

function Index() {
  const formFields = [
    {
      name: 'title',
      label: '标题',
      type: 'text',
      required: true
    },
    {
      name: 'avatar',
      label: '头像',
      type: 'image',
      required: true,
      uploadUrl: 'https://api.example.com/upload',
      maxCount: 1
    },
    {
      name: 'images',
      label: '图片',
      type: 'image',
      uploadUrl: 'https://api.example.com/upload',
      maxCount: 9
    },
    {
      name: 'attachment',
      label: '附件',
      type: 'file',
      uploadUrl: 'https://api.example.com/upload',
      accept: '.pdf,.doc,.docx'
    }
  ]

  const handleSubmit = (values: Record<string, any>) => {
    console.log('表单提交:', values)
  }

  const handleGoToVenueDetail = () => {
    Taro.navigateTo({
      url: '/packageVenue/venue-detail/venue-detail?id=1'
    })
  }

  return (
    <View>
      <View style={{ padding: '20rpx' }}>
        <Button 
          type='primary' 
          onClick={handleGoToVenueDetail}
          style={{ marginBottom: '20rpx' }}
        >
          查看场馆详情
        </Button>
      </View>
      
      <CustomForm
        fields={formFields}
        onSubmit={handleSubmit}
      />
    </View>
  )
}

export default Index
