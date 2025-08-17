import React from 'react'
import { View } from '@tarojs/components'
import GymSelection from '@/components/GymSelection'
import './index.scss'

const GymSelectionList = () => {
  return (
    <View className="gym-selection-page">
      <View className="page-container">
        <GymSelection />
      </View>
    </View>
  )
}

export default GymSelectionList
