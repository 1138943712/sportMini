// 日期格式化
export const formatDate = (date: Date | string | number, format: string = 'YYYY-MM-DD HH:mm:ss'): string => {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = d.getMonth() + 1
  const day = d.getDate()
  const hour = d.getHours()
  const minute = d.getMinutes()
  const second = d.getSeconds()

  const formatObj = {
    YYYY: year,
    MM: month.toString().padStart(2, '0'),
    DD: day.toString().padStart(2, '0'),
    HH: hour.toString().padStart(2, '0'),
    mm: minute.toString().padStart(2, '0'),
    ss: second.toString().padStart(2, '0')
  }

  return format.replace(/(YYYY|MM|DD|HH|mm|ss)/g, (match) => formatObj[match])
}

// 获取相对时间
export const getRelativeTime = (timestamp: number | string | Date): string => {
  const now = new Date().getTime()
  const time = new Date(timestamp).getTime()
  const diff = now - time

  const minute = 1000 * 60
  const hour = minute * 60
  const day = hour * 24
  const month = day * 30
  const year = month * 12

  const diffYear = Math.floor(diff / year)
  const diffMonth = Math.floor(diff / month)
  const diffDay = Math.floor(diff / day)
  const diffHour = Math.floor(diff / hour)
  const diffMinute = Math.floor(diff / minute)

  if (diffYear > 0) return `${diffYear}年前`
  if (diffMonth > 0) return `${diffMonth}个月前`
  if (diffDay > 0) return `${diffDay}天前`
  if (diffHour > 0) return `${diffHour}小时前`
  if (diffMinute > 0) return `${diffMinute}分钟前`
  return '刚刚'
}
