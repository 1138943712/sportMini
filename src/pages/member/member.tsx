import Taro from '@tarojs/taro'
import React, {useState} from "react";
import { View, Text } from '@tarojs/components'
import { Tabs, TabPane,Tabbar  } from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import { Cart, Message, Home, User } from '@nutui/icons-react-taro'

import './member.scss'

const MemberPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#29B6F6'

  const [activeTab, setActiveTab] = useState('home')

  return (
    <View className='memberContainer'>
      {
        Array.from({ length: 100 }).map((_, index) => (
          <View key={index} className='member-item'>
            <Text className='item-text'>会员信息 {index + 1}</Text>
          </View>
        ))
      }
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
