import Taro from '@tarojs/taro'
import React, {useState,useEffect} from "react";
import { View, Text } from '@tarojs/components'
import {Tabs, TabPane, Tabbar, Grid, Image, NoticeBar, ConfigProvider} from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import { Cart, Message, Home, User, Location, Service } from '@nutui/icons-react-taro'

import './member.scss'
import VipBox from "@/components/VipBox";
import BoxContainer from "@/components/BoxContainer";
import {getAnnouncements} from "@/api/announcements";
import {getCourses} from "@/api/course";

const MemberPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#29B6F6'

  const [activeTab, setActiveTab] = useState('home')

  const gridList= [
    {
      label: '场地预约',
      icon: <Location size={24} color={themeColor} />,
      url: '/pages/venue-list/index'
    },
    {
      label: '课程预约',
      icon: <Service size={24} color={themeColor} />,
      url: '/pages/course/index'
    },
    {
      label: '体育馆选择',
      icon: <Home size={24} color={themeColor} />,
      url: '/pages/gym-selection/index'
    },
    {
      label: '积分商城',
      icon: <Cart size={24} color={themeColor} />,
      url: '/pages/mall/index'
    },
    {
      label: '会员充值',
      icon: <User size={24} color={themeColor} />,
      url: '/pages/recharge/index'
    }
  ]
  const handleMore = () => {
    console.log(222)
  }
  const getAnnouncementsList = async () => {
    const res = await getAnnouncements({
      pageNum: 1,
      pageSize: 10
    })
  }
  const getCoursesList = async () => {
    const res = await getCourses({
      pageNum: 1,
      pageSize: 10,
      courseType: 1,
      keyword: ''
    })
  }
  useEffect(() => {
    getAnnouncementsList()
    getCoursesList()
  }, [])
  return (
    <View className='memberContainer'>

      <VipBox />
      <View style={{marginTop: 16}}>
        <Grid gap={8}>
          {gridList.map((item, index) => (
            <Grid.Item key={index} onClick={() => Taro.navigateTo({ url: item.url })}>
              <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                {item.icon}
                <Text>{item.label}</Text>
              </View>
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
        <Tabbar.Item title="我的" icon={<User />} />
      </Tabbar>
    </View>
  )
}

export default MemberPage
