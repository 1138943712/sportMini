declare namespace Course {
  interface CourseCoachDTO {
    id: number
    name: string
    phone?: string
    email?: string
    avatar?: string
  }

  interface Course {
    courseImage?: string;
    id?: number
    courseName: string
    courseType: number
    courseCategory: string
    courseLevel: number
    childName?: string
    coachName?: string
    coaches?: CourseCoachDTO[]
    scheduleTime?: string
    startTime?: string
    endTime?: string
    sessionStartTime?: string
    sessionEndTime?: string
    location?: string
    progress?: number
    status: number // 课程状态: 0-未开始, 1-进行中, 2-已结束, 3-已取消
    enrollCount?: number
    capacity?: number
    durationMinutes?: number
    totalSessions?: number
    price: number
    weekdays?: string
    courseFrequencyType?: number
    // 兼容旧字段
    name?: string
    desc?: string
    description?: string
    createTime?: string
    updateTime?: string
  }
  interface CourseList {
    records: Course[]
  }
  // 课程报名
  interface EnrollCourse {
    id?: number // 报名ID
    courseId: number // 课程ID
    courseName: string // 课程名称
    userId: number // 用户ID
    userName: string // 用户姓名
    phoneNumber: string // 用户手机号
    userType: number // 用户类型：1-会员，2-子女
    parentId?: number // 家长ID（当用户类型为子女时使用）
    parentName?: string // 家长姓名（当用户类型为子女时使用）
    enrollTime?: string // 报名时间
    cancelTime?: string // 取消时间
    payAmount: number // 实际支付金额
    paymentType: Common.PayType // 支付类型

    payTime?: string // 支付时间
    transactionId?: string // 交易流水号
    status: number // 状态：0-待支付，1-已报名，2-已取消，3-已完成
    remark?: string // 备注
    createTime?: string // 创建时间
    createBy?: string // 创建者
    updateTime?: string // 更新时间
    updateBy?: string // 更新者
  }
  // 签到
  interface CourseCheckIn {

    id?: number
    userId: number
    userName: string
    courseId: number
    courseName: string
    attendanceTime?: string
    attendanceType: number
    userType: number
    operatorId?: number
    operatorName?: string
    createBy?: string
    createTime?: string
    updateBy?: string
    updateTime?: string
    remark?: string


  }


}
