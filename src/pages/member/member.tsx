import Taro from '@tarojs/taro'
import React, {useState} from "react";
import { View, Text } from '@tarojs/components'
import { Tabs, TabPane,Tabbar  } from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import { Cart, Message, Home, User } from '@nutui/icons-react-taro'

import './member.scss'
import VipBox from "@/components/VipBox";

const MemberPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#29B6F6'

  const [activeTab, setActiveTab] = useState('home')
  const mockVipData = {
    id: '12345',
    name: '张三',
    level: '1',
    expirationDate: '2024-12-31',
    status: 'active',
    points: 1000,
    balance: 500
  }

  return (
    <View className='memberContainer'>

      <VipBox {...mockVipData} />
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
