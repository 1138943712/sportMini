import React, { useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, ScrollView } from '@tarojs/components'
import { Button, Tabs, TabPane, Divider } from '@nutui/nutui-react-taro'
import './venue-book.scss'

// mock数据
function getNext7Days(): { label: string; date: string }[] {
  const days = ['日', '一', '二', '三', '四', '五', '六']
  const res: { label: string; date: string }[] = []
  const now = new Date()
  for (let i = 0; i < 7; i++) {
    const d = new Date(now.getTime() + i * 24 * 60 * 60 * 1000)
    res.push({
      label: i === 0 ? '今天' : `周${days[d.getDay()]}`,
      date: `${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`
    })
  }
  return res
}
const courtTypes = [
  { label: 'A座羽毛球', value: 'A' },
  { label: 'B座羽毛球', value: 'B' },
  { label: 'BC座羽毛球', value: 'C' },
  { label: 'D座羽毛球', value: 'D' },
]
const timeSlots = [
  '08:00-09:00', '09:00-10:00', '10:00-11:00', '11:00-12:00',
  '12:00-13:00', '13:00-14:00', '14:00-15:00', '15:00-16:00',
  '16:00-17:00', '17:00-18:00'
]
const courtNumbers = ['1号', '2号', '3号', '4号', '5号','6号','7号']

// 0:不可选 1:可预订 2:已选
const genMockTable = () => {
  const table: { status: number, price?: number }[][] = []
  for (let i = 0; i < timeSlots.length; i++) {
    const row: { status: number, price?: number }[] = []
    for (let j = 0; j < courtNumbers.length; j++) {
      // 随机生成可预订和不可选
      if ((i + j) % 3 === 0) {
        row.push({ status: 1, price: 60 })
      } else {
        row.push({ status: 0 })
      }
    }
    table.push(row)
  }
  return table
}

const VenueBook: React.FC = () => {
  const [activeDate, setActiveDate] = useState(2)
  const [activeCourtType, setActiveCourtType] = useState(0)
  const [dateList] = useState<{ label: string; date: string }[]>(getNext7Days())
  const [table, setTable] = useState(genMockTable())
  const [selected, setSelected] = useState<{ row: number, col: number }[]>([])

  // 选择单元格
  const handleCellClick = (row: number, col: number) => {
    const cell = table[row][col]
    if (cell.status === 1) {
      const idx = selected.findIndex(item => item.row === row && item.col === col)
      let newSelected = [...selected]
      if (idx > -1) {
        newSelected.splice(idx, 1)
      } else {
        newSelected.push({ row, col })
      }
      setSelected(newSelected)
    }
  }

  // 计算合计
  const total = selected.reduce((sum, item) => {
    const cell = table[item.row][item.col]
    return sum + (cell.price || 0)
  }, 0)

  // 切换日期/场地类型时重置选择
  const handleDateChange = (idx: number) => {
    setActiveDate(idx)
    setSelected([])
    setTable(genMockTable())
  }
  const handleCourtTypeChange = (idx: number) => {
    setActiveCourtType(idx)
    setSelected([])
    setTable(genMockTable())
  }

  // 提交订单
  const handleSubmit = () => {
    if (selected.length === 0) {
      Taro.showToast({ title: '请选择场地', icon: 'none' })
      return
    }
    Taro.showToast({ title: '预订成功', icon: 'success' })
  }

  return (
    <View className='venue-book'>
  
      <View className='venue-book-notice'>
        提交订单即代表认可并遵守 <Text className='venue-book-link'>《运动须知》</Text>
      </View>
      <ScrollView scrollX className='venue-book-date-scroll'>
        <View className='venue-book-date-list'>
          {dateList.map((item, idx) => (
            <View
              key={item.date}
              className={`venue-book-date-item${activeDate === idx ? ' active' : ''}`}
              onClick={() => handleDateChange(idx)}
            >
              <Text className='date-label'>{item.label}</Text>
              <Text className='date-value'>{item.date}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
      <View className='venue-book-tabs'>
        {courtTypes.map((item, idx) => (
          <View
            key={item.value}
            className={`venue-book-tab${activeCourtType === idx ? ' active' : ''}`}
            onClick={() => handleCourtTypeChange(idx)}
          >
            {item.label}
          </View>
        ))}
      </View>
      <View className='venue-book-table-wrap'>
        <View className='venue-book-table'>
          <View className='venue-book-table-header'>
            <View className='venue-book-table-cell time-header'></View>
            {courtNumbers.map((num, idx) => (
              <View key={num} className='venue-book-table-cell court-header'>{num}</View>
            ))}
          </View>
          {timeSlots.map((slot, rowIdx) => (
            <View key={slot} className='venue-book-table-row'>
              <View className='venue-book-table-cell time-cell'>{slot}</View>
              {courtNumbers.map((num, colIdx) => {
                const cell = table[rowIdx][colIdx]
                const isSelected = selected.some(item => item.row === rowIdx && item.col === colIdx)
                let cellClass = 'venue-book-table-cell'
                if (cell.status === 0) cellClass += ' disabled'
                if (cell.status === 1) cellClass += ' available'
                if (isSelected) cellClass += ' selected'
                return (
                  <View
                    key={num}
                    className={cellClass}
                    onClick={() => handleCellClick(rowIdx, colIdx)}
                  >
                    {cell.status === 1 && cell.price ? cell.price.toFixed(2) : ''}
                  </View>
                )
              })}
            </View>
          ))}
        </View>
      </View>
      <View className='venue-book-legend'>
        <View className='legend-item selected'></View><Text>已选择</Text>
        <View className='legend-item available'></View><Text>可预订</Text>
        <View className='legend-item disabled'></View><Text>不可选</Text>
      </View>
      <View className='venue-book-footer'>
        <View className='venue-book-total'>合计：<Text className='venue-book-total-amount'>￥{total.toFixed(2)}</Text></View>
        <Button className='venue-book-submit' type='primary' onClick={handleSubmit}>提交订单</Button>
      </View>
    </View>
  )
}

export default VenueBook 