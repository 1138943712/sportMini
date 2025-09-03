import React from "react";
import NutList from "@/components/cusList";
import { View, Text } from "@tarojs/components";
import { Cell, CellGroup, Button } from '@nutui/nutui-react-taro'
import { Clock, User, Wallet, Star, Home, ArrowDotLeft, ArrowRight } from '@nutui/icons-react-taro'
import { useTokenValidation } from '@/utils/useTokenCheck'
import Taro from '@tarojs/taro'

interface ListItem {
  id: number;
  name: string;
  description: string;
}

function MyPage() {
  // 检查token状态（不强制跳转）
  const isLoggedIn = useTokenValidation()

  const fetchData = async (page: number): Promise<ListItem[]> => {
    // 模拟数据获取
    return new Promise((resolve) => {
      setTimeout(() => {
        const data: ListItem[] = Array.from({ length: 20 }, (_, index) => ({
          id: (page - 1) * 10 + index + 1,
          name: `项目 ${(page - 1) * 10 + index + 1}`,
          description: `这是项目 ${(page - 1) * 10 + index + 1} 的描述`,
        }));
        resolve(data);
      }, 1000);
    });
  };

  // 导航到消费记录页面
  const navigateToConsumption = () => {
    if (!isLoggedIn) {
      Taro.showModal({
        title: '提示',
        content: '查看消费记录需要先登录，是否前往登录？',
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
      url: '/packageBusiness/consumption/consumption'
    })
  }

  // 处理需要登录的功能
  const handleLoginRequired = (feature: string) => {
    if (!isLoggedIn) {
      Taro.showModal({
        title: '提示',
        content: `${feature}需要先登录，是否前往登录？`,
        success: (res) => {
          if (res.confirm) {
            Taro.navigateTo({
              url: '/packageUser/login/login'
            })
          }
        }
      })
    }
  }

  // 身份选择功能
  const handleIdentitySelection = () => {
    Taro.navigateTo({
      url: '/packageBusiness/identity-selection/identity-selection'
    })
  }

  // 体育馆选择功能
  const handleGymSelection = () => {
    Taro.navigateTo({
      url: '/pages/gym-selection/index'
    })
  }

  return (
    <View style={{ padding: '16px', background: '#f5f5f5', minHeight: '100vh' }}>
      {/* 用户信息区域 */}
      <View style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        padding: '20px',
        marginBottom: '16px',
        color: 'white'
      }}>
        {isLoggedIn ? (
          <View style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <View style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <User color="white" />
            </View>
            <View>
              <Text style={{ fontSize: '18px', fontWeight: '600', display: 'block' }}>用户名</Text>
              <Text style={{ fontSize: '14px', opacity: 0.8, display: 'block' }}>会员等级：黄金会员</Text>
            </View>
          </View>
        ) : (
          <View style={{ textAlign: 'center' }}>
            <View style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px'
            }}>
              <User color="white" />
            </View>
            <Text style={{ fontSize: '16px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>您还未登录</Text>
            <Button
              size="small"
              type="default"
              style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', color: 'white' }}
              onClick={() => Taro.navigateTo({ url: '/packageUser/login/login' })}
            >
              立即登录
            </Button>
          </View>
        )}
      </View>

      {/* 功能菜单 */}
      <CellGroup style={{ borderRadius: '12px', overflow: 'hidden', marginBottom: '16px' }}>
        <Cell
          title="身份选择"
          description="切换家长端和商家端"
          onClick={handleIdentitySelection}
          style={{ cursor: 'pointer' }}
        >
          <ArrowRight />
        </Cell>
        <Cell
          title="体育馆选择"
          description="选择您要使用的体育馆"
          onClick={handleGymSelection}
          style={{ cursor: 'pointer' }}
        >
          <Home />
        </Cell>
        <Cell
          title="消费记录"
          onClick={navigateToConsumption}
          style={{ cursor: 'pointer' }}
        >
          <Clock />
        </Cell>
        <Cell
          title="我的钱包"
          onClick={() => handleLoginRequired('查看钱包')}
          style={{ cursor: 'pointer' }}
        >
          <Wallet />
        </Cell>
        <Cell
          title="我的收藏"
          onClick={() => handleLoginRequired('查看收藏')}
          style={{ cursor: 'pointer' }}
        >
          <Star />
        </Cell>
      </CellGroup>

      {/* 原有列表内容 */}
      <View style={{ background: 'white', borderRadius: '12px', padding: '16px' }}>
        <Text style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', display: 'block' }}>我的项目</Text>
        <NutList fetchData={fetchData} renderItem={(item: ListItem) => {
          return (
            <View style={{
              padding: '12px',
              borderBottom: '1px solid #f0f0f0',
              marginBottom: '8px'
            }}>
              <View style={{ fontSize: '16px', fontWeight: '500', marginBottom: '4px' }}>{item.name}</View>
              <View style={{ fontSize: '14px', color: '#666' }}>{item.description}</View>
            </View>
          );
        }}/>
      </View>
    </View>
  );
};

export default MyPage;
