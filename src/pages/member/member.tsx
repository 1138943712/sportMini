import Taro from '@tarojs/taro'
import React, {useState} from "react";
import { View, Text } from '@tarojs/components'
import {Tabs, TabPane, Tabbar, Grid, Image, NoticeBar, ConfigProvider} from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import { Cart, Message, Home, User } from '@nutui/icons-react-taro'

import './member.scss'
import VipBox from "@/components/VipBox";
import BoxContainer from "@/components/BoxContainer";

const MemberPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#29B6F6'

  const [activeTab, setActiveTab] = useState('home')
  const mockVipData = {
    id: '12345',
    name: '张三',
    level: '2',
    expirationDate: '2024-12-31',
    status: 'active',
    points: 1000,
    balance: 500
  }
  const gridList= [
    {
      label: '场地预约',
      icon: 'https://example.com/icon1.png',
      url: '/pages/reservation/index'
    },
    {
      label: '课程预约',
      icon: 'https://example.com/icon2.png',
      url: '/pages/course/index'
    },
    {
      label: '积分商城',
      icon: 'https://example.com/icon3.png',
      url: '/pages/mall/index'
    },
    {
      label: '会员充值',
      icon: 'https://example.com/icon4.png',
      url: '/pages/recharge/index'
    }
  ]
  const handleMore = () => {
    console.log(222)
  }
  return (
    <View className='memberContainer'>

      <VipBox {...mockVipData} />
      <View style={{marginTop: 16}}>
        <Grid gap={8}>
          {gridList.map((item, index) => (
            <Grid.Item key={index} onClick={() => Taro.navigateTo({ url: item.url })}>
              <Image src={item.icon} style={{ width: '50px', height: '50px' }} />
              <Text>{item.label}</Text>
            </Grid.Item>
          ))}

        </Grid>
      </View>
      <View style={{marginTop: 16}}>
        <ConfigProvider
          theme={{
            nutuiNoticebarBackground: '#EDF4FF',
            nutuiNoticebarColor: '#3768FA',
          }}
        >
          <NoticeBar content='测试测试' scrollable />

        </ConfigProvider>
      </View>
      <View style={{marginTop: 16}}>
        <BoxContainer title='热门活动' onMoreClick={handleMore}>
          1111
        </BoxContainer>
      </View>
      <View style={{marginTop: 16}}>
        <BoxContainer title='热门课程' onMoreClick={handleMore}>
          1111
        </BoxContainer>
      </View>

      <Tabbar fixed>
        <Tabbar.Item title="首页" icon={<Home />} />
        <Tabbar.Item title="预约" icon={<Message />} />
        <Tabbar.Item title="购物车" icon={<Cart />} />
        <Tabbar.Item title="我的" icon={<User />} />
      </Tabbar>
    </View>
  )
}

export default MemberPage
