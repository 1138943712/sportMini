import React from "react";
import { View, Text } from "@tarojs/components";
import './index.scss'

interface VipInfo {
  id: number;
  name: string;
  level: string;
  expirationDate: string;
  status: string;
  points: number;
  balance: number;
}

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

const VipBox: React.FC<VipInfo> = (vipInfo) => {
  const bgStyle = {
    background: levelColorMap[vipInfo.level] || '#1E88E5',
  };

  return (
    <View style={bgStyle} className='vip-box'>
      <View className='vip-header'>
        <Text className='vip-title'>{vipInfo.name || '会员卡'}</Text>
        <View className='vip-level-tag'>{levelMap[vipInfo.level] || '会员等级'}</View>
      </View>

      <View className='vip-stats'>
        <View className='stat-item'>
          <Text className='stat-label'>余额</Text>
          <Text className='stat-value'>¥{vipInfo.balance.toFixed(2)}</Text>
        </View>
        <View className='stat-item'>
          <Text className='stat-label'>积分</Text>
          <Text className='stat-value'>{vipInfo.points}</Text>
        </View>
      </View>

      <View className='vip-footer'>
        <Text className='expiration'>有效期至: {vipInfo.expirationDate}</Text>
      </View>

      {/* 装饰元素 */}
      <View className='decoration-circle circle-large'></View>
      <View className='decoration-circle circle-small'></View>
    </View>
  );
}

export default VipBox;
