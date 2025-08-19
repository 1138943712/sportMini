import React, { useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { Cell, CellGroup, Button, Input, Avatar, Toast, Dialog } from '@nutui/nutui-react-taro'
import { User, Edit, Photograph } from '@nutui/icons-react-taro'
import Taro, { useReachBottom } from '@tarojs/taro'
import { chooseImage, uploadFile } from '@/utils/upload'
import useUserStore from '@/store/user'

import './user-profile.scss'
import { addBaseUrl } from '@/utils/tools'
import { updateUserInfo } from '@/api/user'

const UserProfile: React.FC = () => {
  const { userInfo, fetchUserInfo, setUserInfo, loading } = useUserStore()

  useEffect(() => {
    fetchUserInfo()
  }, [])

  const [isEditingName, setIsEditingName] = useState(false)
  const [tempName, setTempName] = useState('')
  const [uploading, setUploading] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMsg, setToastMsg] = useState('')

  const saveUserInfo = (newUserInfo: any) => {
    try {
      setUserInfo(newUserInfo)
      Taro.setStorageSync('userInfo', newUserInfo)
    } catch (error) {
      console.error('保存用户信息失败:', error)
    }
  }

  const showToast = (message: string) => {
    setToastMsg(message)
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 2000)
  }

  // 选择并上传头像
  const handleAvatarUpload = async () => {
    try {
      setUploading(true)
      const imagePaths = await chooseImage(1)

      if (imagePaths.length > 0) {
        // 这里应该调用实际的上传API
        // const uploadUrl = await uploadFile({
        //   url: 'your-upload-api-endpoint',
        //   filePath: imagePaths[0],
        //   name: 'avatar'
        // })

        // 模拟上传成功，使用本地图片路径
        const newUserInfo = {
          ...userInfo,
          avatar: addBaseUrl(imagePaths[0])
        }


        // 确保 id 存在再调用更新接口
        if (userInfo?.id) {
          updateUserInfo({
            ...userInfo,
            avatar: imagePaths[0]
          })
        }
        saveUserInfo(newUserInfo)
        showToast('头像更新成功')
      }
    } catch (error) {
      console.error('上传头像失败:', error)
      showToast('上传头像失败，请重试')
    } finally {
      setUploading(false)
    }
  }

  // 开始编辑名称
  const startEditName = () => {
    setTempName(userInfo?.nickname || '')
    setIsEditingName(true)
  }

  // 保存名称
  const saveName = () => {
    if (!tempName.trim()) {
      showToast('名称不能为空')
      return
    }

    if (tempName.length > 20) {
      showToast('名称长度不能超过20个字符')
      return
    }

    const newUserInfo = {
      ...userInfo,
      nickname: tempName.trim(),

    }
    saveUserInfo(newUserInfo)
    // 确保 id 存在再调用更新接口
    if (userInfo?.id) {
      updateUserInfo({
        ...userInfo,
      nickname: tempName.trim(),
      }).then(() => {
        fetchUserInfo()
      }).catch(() => {
        showToast('名称更新失败')
      })


    }
    setIsEditingName(false)
    showToast('名称更新成功')
  }

  // 取消编辑
  const cancelEdit = () => {
    setIsEditingName(false)
    setTempName('')
  }

  // 退出登录
  const handleLogout = () => {
    console.log('退出登录');


    Dialog.open('confirm', {
      title: '确认退出',
      content: '确定要退出登录吗？',
      onConfirm: () => {
        try {
          const { clearUserInfo } = useUserStore.getState()
          clearUserInfo()
          Taro.removeStorageSync('token')
          Taro.removeStorageSync('userInfo')
          Taro.reLaunch({
            url: '/packageUser/login/login'
          })
        } catch (error) {
          console.error('退出登录失败:', error)
        }
      }
    })
  }

  if (loading) {
    return (
      <View className='user-profile'>
        <View style={{ padding: '100rpx', textAlign: 'center' }}>
          <Text>加载中...</Text>
        </View>
      </View>
    )
  }

  return (
    <View className='user-profile'>
       <Dialog id="confirm" />
      {/* 头像区域 */}
      <View className='avatar-section'>
        <View className='avatar-container' onClick={handleAvatarUpload}>
          {userInfo?.avatar ? (
            <Image
              className='avatar-image'
              src={userInfo.avatar ? addBaseUrl(userInfo.avatar) : ''}
              mode='aspectFill'
            />
          ) : (
            <Avatar
              className='avatar-placeholder'
              size='100%'
              icon={<User />}
            />
          )}
          <View className='camera-overlay'>
            <Photograph size='20' color='#fff' />
          </View>
          {uploading && (
            <View className='uploading-mask'>
              <Text className='uploading-text'>上传中...</Text>
            </View>
          )}
        </View>
        <Text className='avatar-tip'>点击更换头像</Text>
      </View>

      {/* 用户信息 */}
      <View className='info-section'>
        <CellGroup>
          <Cell
            title='用户名称'
            extra={
              isEditingName ? (
                <View className='name-edit-container'>
                  <Input
                    className='name-input'
                    value={tempName}
                    placeholder='请输入用户名称'
                    maxLength={20}
                    type='nickname'

                    onChange={(value) => setTempName(value)}
                  />
                  <View className='name-edit-actions'>
                    <Button
                      size='small'
                      type='primary'
                      onClick={saveName}
                    >
                      保存
                    </Button>
                    <Button
                      size='small'
                      onClick={cancelEdit}
                    >
                      取消
                    </Button>
                  </View>
                </View>
              ) : (
                <View className='name-display' onClick={startEditName}>
                  <Text className='name-text'>{userInfo?.nickname || '未设置'}</Text>

                  <Edit size='16' color='#999' />
                </View>
              )
            }
          />

          <Cell
            title='手机号码'
            extra={userInfo?.phone || userInfo?.phoneNumber || '未设置'}
          />

          <Cell
            title='邮箱地址'
            extra='未设置'
          />
        </CellGroup>
      </View>

      {/* 操作按钮 */}
      <View className='action-section'>
        <Button
          className='logout-btn'
          type='danger'
          block
          onClick={handleLogout}
        >
          退出登录
        </Button>
      </View>

      {/* Toast 提示 */}
      <Toast
        visible={toastVisible}
        msg={toastMsg}
        type='text'
      />
    </View>
  )
}

export default UserProfile
