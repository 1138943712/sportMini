import React, { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import {
  Cell,
  CellGroup,
  Avatar,
  Badge,
  Button,
  Loading,
  ConfigProvider
} from '@nutui/nutui-react-taro';
import {
  User,
  Setting,
  Order,
  Service,
  Heart,
  Location,
  Phone,
  Right
} from '@nutui/icons-react-taro';
import { useAppStore } from '../../store';
import './index.scss';

interface UserProfile {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  memberLevel: string;
  points: number;
}

interface OrderSummary {
  pending: number;
  completed: number;
  cancelled: number;
  total: number;
}

const ProfilePage: React.FC = () => {
  const { userInfo } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [orderSummary, setOrderSummary] = useState<OrderSummary>({
    pending: 0,
    completed: 0,
    cancelled: 0,
    total: 0
  });

  useEffect(() => {
    fetchUserProfile();
    fetchOrderSummary();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProfile({
        id: '1',
        name: userInfo?.username || '家长用户',
        phone: userInfo?.phone || '138****8888',
        avatar: '',
        memberLevel: '黄金会员',
        points: 1280
      });
    } catch (error) {
      console.error('获取用户信息失败:', error);
      Taro.showToast({
        title: '获取用户信息失败',
        icon: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderSummary = async () => {
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setOrderSummary({
        pending: 2,
        completed: 15,
        cancelled: 1,
        total: 18
      });
    } catch (error) {
      console.error('获取订单统计失败:', error);
    }
  };

  const handleNavigation = (path: string) => {
    Taro.navigateTo({
      url: path
    });
  };

  const handleLogout = () => {
    Taro.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除用户信息和token
          Taro.removeStorageSync('token');
          Taro.removeStorageSync('userInfo');
          
          // 返回登录页面
          Taro.reLaunch({
            url: '/pages/gym-selection/index'
          });
        }
      }
    });
  };

  if (loading) {
    return (
      <View className="profile-page">
        <View className="loading-container">
          <Loading type="spinner" />
          <Text className="loading-text">加载中...</Text>
        </View>
      </View>
    );
  }

  return (
    <ConfigProvider>
      <View className="profile-page">
        {/* 用户信息头部 */}
        <View className="profile-header">
          <View className="user-info">
            <Avatar
              size="large"
              src={profile?.avatar}
              className="user-avatar"
            >
              {profile?.name?.charAt(0) || 'U'}
            </Avatar>
            <View className="user-details">
              <Text className="user-name">{profile?.name}</Text>
              <Text className="user-phone">{profile?.phone}</Text>
              <View className="user-level">
                <Badge value={profile?.memberLevel} className="level-badge" />
                <Text className="points-text">积分: {profile?.points}</Text>
              </View>
            </View>
          </View>
          <Button
            size="small"
            fill="outline"
            onClick={() => handleNavigation('/packageParent/account-management/index')}
          >
            编辑资料
          </Button>
        </View>

        {/* 订单统计 */}
        <View className="order-summary">
          <Text className="section-title">我的订单</Text>
          <View className="order-stats">
            <View 
              className="stat-item"
              onClick={() => handleNavigation('/packageParent/order-management/index?status=pending')}
            >
              <Text className="stat-number">{orderSummary.pending}</Text>
              <Text className="stat-label">待付款</Text>
            </View>
            <View 
              className="stat-item"
              onClick={() => handleNavigation('/packageParent/order-management/index?status=completed')}
            >
              <Text className="stat-number">{orderSummary.completed}</Text>
              <Text className="stat-label">已完成</Text>
            </View>
            <View 
              className="stat-item"
              onClick={() => handleNavigation('/packageParent/order-management/index?status=cancelled')}
            >
              <Text className="stat-number">{orderSummary.cancelled}</Text>
              <Text className="stat-label">已取消</Text>
            </View>
            <View 
              className="stat-item"
              onClick={() => handleNavigation('/packageParent/order-management/index')}
            >
              <Text className="stat-number">{orderSummary.total}</Text>
              <Text className="stat-label">全部订单</Text>
            </View>
          </View>
        </View>

        {/* 功能菜单 */}
        <View className="menu-section">
          <CellGroup>
            <Cell
              title="子女管理"
              description="管理子女信息和课程"
              extra={<Right />}
              onClick={() => handleNavigation('/packageParent/child-management/index')}
            >
              <User className="menu-icon" />
            </Cell>
            <Cell
              title="账户管理"
              description="个人信息和安全设置"
              extra={<Right />}
              onClick={() => handleNavigation('/packageParent/account-management/index')}
            >
              <Setting className="menu-icon" />
            </Cell>
            <Cell
              title="我的订单"
              description="查看所有订单记录"
              extra={<Right />}
              onClick={() => handleNavigation('/packageParent/order-management/index')}
            >
              <Order className="menu-icon" />
            </Cell>
          </CellGroup>
        </View>

        {/* 其他功能 */}
        <View className="menu-section">
          <CellGroup>
            <Cell
              title="客服中心"
              description="在线客服和帮助"
              extra={<Right />}
              onClick={() => handleNavigation('/packageParent/customer-service/index')}
            >
              <Service className="menu-icon" />
            </Cell>
            <Cell
              title="意见反馈"
              description="提出您的宝贵意见"
              extra={<Right />}
              onClick={() => handleNavigation('/packageParent/feedback/index')}
            >
              <Heart className="menu-icon" />
            </Cell>
            <Cell
              title="关于我们"
              description="了解更多信息"
              extra={<Right />}
              onClick={() => handleNavigation('/packageParent/about/index')}
            >
              <Location className="menu-icon" />
            </Cell>
            <Cell
              title="联系我们"
              description="获取联系方式"
              extra={<Right />}
              onClick={() => Taro.makePhoneCall({ phoneNumber: '400-123-4567' })}
            >
              <Phone className="menu-icon" />
            </Cell>
          </CellGroup>
        </View>

        {/* 退出登录 */}
        <View className="logout-section">
          <Button
            block
            type="danger"
            fill="outline"
            onClick={handleLogout}
          >
            退出登录
          </Button>
        </View>
      </View>
    </ConfigProvider>
  );
};

export default ProfilePage;