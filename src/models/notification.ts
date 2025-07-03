// 消息类型枚举
const MessageType = {
  ALL: 0,
  RESERVATION: 1,
  ACTIVITY: 2,
  SYSTEM: 3
};

// 模拟消息数据
const mockNotifications = [
  {
    id: 1,
    type: MessageType.RESERVATION,
    title: "预约提醒",
    icon: "calendar",
    iconColor: "#3b82f6",
    time: "1小时前",
    content: "您预约的篮球馆 A区场地，今日14:00-15:00，请准时到场使用。",
    read: false,
    details: {
      venue: "篮球馆 A区场地",
      date: "2025-07-04",
      time: "14:00-15:00",
      address: "体育中心3号楼2层",
      contact: "王经理 13800138000",
      notes: "请提前10分钟到场签到，穿着运动鞋入场"
    }
  },
  {
    id: 2,
    type: MessageType.RESERVATION,
    title: "课程提醒",
    icon: "dumbbell",
    iconColor: "#10b981",
    time: "2小时前",
    content: "您报名的'高级瑜伽修炼课程'将在明天(5月17日)19:30开始，请做好准备。",
    read: false,
    details: {
      course: "高级瑜伽修炼课程",
      date: "2025-07-05",
      time: "19:30-21:00",
      instructor: "张老师",
      location: "瑜伽馆B厅",
      requirements: "请自备瑜伽垫和水杯",
      notes: "课程前2小时请勿进食"
    }
  },
  {
    id: 3,
    type: MessageType.ACTIVITY,
    title: "活动通知",
    icon: "trophy",
    iconColor: "#f97316",
    time: "昨天",
    content: "'夏季健身挑战赛'报名已开始，前10名报名者可获得精美运动毛巾一条。",
    read: true,
    details: {
      event: "夏季健身挑战赛",
      date: "2025-07-15 至 2025-08-15",
      location: "健身中心主馆",
      rewards: "前10名报名者获得运动毛巾，最终胜出者获得年卡会员",
      rules: "连续30天完成指定健身任务，每日打卡记录",
      contact: "李教练 13900139000",
      notes: "报名截止日期：2025-07-10"
    }
  },
  {
    id: 4,
    type: MessageType.ACTIVITY,
    title: "会员福利",
    icon: "gift",
    iconColor: "#8b5cf6",
    time: "3天前",
    content: "您已获得生日优惠券一张，价值100元，有效期30天，请在'我的-优惠券'中查看。",
    read: true,
    details: {
      coupon: "生日专属优惠券",
      value: "100元",
      validity: "2025-07-01 至 2025-07-31",
      usage: "可用于场地预约、课程报名、商品购买",
      conditions: "单笔消费满300元可用",
      notes: "此优惠券不可与其他活动叠加使用"
    }
  },
  {
    id: 5,
    type: MessageType.SYSTEM,
    title: "系统通知",
    icon: "bullhorn",
    iconColor: "#6b7280",
    time: "5天前",
    content: "游泳馆将于5月20日起进行为期3天的设备维护，期间暂停营业，给您带来不便敬请谅解。",
    read: true,
    details: {
      subject: "游泳馆设备维护通知",
      period: "2025-07-20 至 2025-07-22",
      affected: "游泳馆全部区域",
      alternative: "期间可使用其他场馆设施",
      contact: "客服热线 400-123-4567",
      notes: "维护完成后将提供更优质的服务体验"
    }
  }
];

export { MessageType, mockNotifications };
