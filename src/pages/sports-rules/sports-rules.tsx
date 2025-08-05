import React from 'react'
import Taro from '@tarojs/taro'
import { View, Text, ScrollView } from '@tarojs/components'
import { Button } from '@nutui/nutui-react-taro'
import './sports-rules.scss'

const SportsRules: React.FC = () => {
  const handleBack = () => {
    Taro.navigateBack()
  }

  const rulesData = [
    {
      title: '入场须知',
      items: [
        '请携带有效身份证件进入场馆',
        '请穿着运动服装和运动鞋',
        '禁止携带危险物品入场',
        '请配合工作人员进行体温检测',
        '场馆内禁止吸烟、饮酒'
      ]
    },
    {
      title: '运动安全',
      items: [
        '运动前请充分热身，避免运动伤害',
        '如有心脏病、高血压等疾病，请谨慎参与运动',
        '运动过程中如感到不适，请立即停止运动',
        '请根据自身能力选择合适的运动强度',
        '使用器械前请检查设备是否完好'
      ]
    },
    {
      title: '场地使用',
      items: [
        '请按预约时间准时到场，逾期不候',
        '请爱护场地设施，损坏照价赔偿',
        '场地内请保持安静，避免大声喧哗',
        '请将个人物品妥善保管，贵重物品请寄存',
        '使用完毕后请及时归还器材'
      ]
    },
    {
      title: '预约规则',
      items: [
        '每人每日最多可预约2个时段',
        '预约成功后请按时到场，无故缺席将影响信用',
        '如需取消预约，请提前2小时操作',
        '恶意占用场地资源者将被列入黑名单',
        '预约费用一经支付，概不退还'
      ]
    },
    {
      title: '疫情防控',
      items: [
        '进入场馆请佩戴口罩',
        '配合工作人员进行健康码查验',
        '保持适当社交距离，避免聚集',
        '如有发热、咳嗽等症状，请勿入场',
        '请配合场馆的消毒防疫工作'
      ]
    },
    {
      title: '其他事项',
      items: [
        '场馆内禁止拍照、录像',
        '请遵守场馆开放时间',
        '如有疑问，请咨询现场工作人员',
        '本须知最终解释权归场馆所有',
        '违反规定者，场馆有权拒绝提供服务'
      ]
    }
  ]

  return (
    <View className='sports-rules'>
      <View className='sports-rules-header'>
        <Text className='title'>运动须知</Text>
        <Text className='subtitle'>请仔细阅读以下规则，确保安全运动</Text>
      </View>
      
      <ScrollView scrollY className='sports-rules-content'>
        {rulesData.map((section, index) => (
          <View key={index} className='rules-section'>
            <View className='section-header'>
              <View className='section-number'>{index + 1}</View>
              <Text className='section-title'>{section.title}</Text>
            </View>
            <View className='section-content'>
              {section.items.map((item, itemIndex) => (
                <View key={itemIndex} className='rule-item'>
                  <View className='rule-dot'></View>
                  <Text className='rule-text'>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
        
        <View className='agreement-section'>
          <View className='agreement-box'>
            <Text className='agreement-title'>重要提醒</Text>
            <Text className='agreement-text'>
              参与运动存在一定风险，请根据自身身体状况合理安排运动。
              场馆方已尽到安全提醒义务，运动者应对自身安全负责。
              如在运动过程中发生意外，请及时联系现场工作人员。
            </Text>
          </View>
        </View>
      </ScrollView>
      
      <View className='sports-rules-footer'>
        <Button type='primary' className='back-btn' onClick={handleBack}>
          我已阅读并同意
        </Button>
      </View>
    </View>
  )
}

export default SportsRules