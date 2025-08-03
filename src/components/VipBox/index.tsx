import React, { useEffect } from "react";

import { View, Text } from "@tarojs/components";
import './index.scss'
import useUserStore from '@/store/user'

const levelMap: Record<string, string> = {
  '1': '普通会员',
  '2': '银卡会员',
  '3': '金卡会员',
  '4': '钻石会员',
};

const levelColorMap: Record<string, string> = {
  '1': 'linear-gradient(135deg, #16d9e3, #30c7ec)', // 青蓝渐变
  '2': 'linear-gradient(135deg, #b2b6ff, #7f8fff)', // 银卡蓝紫渐变
  '3': 'linear-gradient(135deg, #ffd700, #ffb300)', // 金卡金黄渐变
  '4': 'linear-gradient(135deg, #a770ef, #fda085)', // 钻石紫橙渐变
};

const VipBox: React.FC = () => {
  const { userInfo, loading, fetchUserInfo } = useUserStore()

  // 获取用户信息
  useEffect(() => {
    fetchUserInfo()
  }, [])
  console.log(userInfo);


  // 根据用户类型确定会员等级
  const getUserLevel = () => {
    if (!userInfo?.userType) return '1'
    return userInfo.userType.toString()
  }

  const userLevel = getUserLevel()
  const bgStyle = {
    background: levelColorMap[userLevel] || '#1E88E5',
  };
  if (loading) {
    return (
      <View className='vip-box' style={{ background: '#1E88E5' }}>
        <Text>加载中...</Text>
      </View>
    )
  }

  return (
    <View style={bgStyle} className='vip-box'>
      <View className='vip-header'>
        <Text className='vip-title'>{userInfo?.realName || userInfo?.nickname || '会员卡'}</Text>
        <View className='vip-level-tag'>{levelMap[userLevel] || '普通会员'}</View>
      </View>

      <View className='vip-stats'>
        <View className='stat-item'>
          <Text className='stat-label'>手机号</Text>
          <Text className='stat-value'>{userInfo?.phone || '未绑定'}</Text>
        </View>

      </View>

      <View className='vip-footer'>
        <Text className='expiration'>注册时间: {userInfo?.createTime?.split(' ')[0] || '未知'}</Text>
      </View>

      {/* 装饰元素 */}
      <View className='decoration-circle circle-large'></View>
      <View className='decoration-circle circle-small'></View>
    </View>
  );
}

export default VipBox;
