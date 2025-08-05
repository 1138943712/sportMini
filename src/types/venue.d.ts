declare namespace Venue {
  interface ListItem {
    pageNum: number;
    pageSize: number;
    name?: string;
    deptId?: number;
    status?: number;
    description?: string;
    id?: number;
  }

  interface Price {
    id: number | null;
    venueNumberId: number;
    priceDate: string;
    startTime: string;
    endTime: string;
    price: number;
    isDefault: boolean;
    isAvailable: boolean;
  }

  interface VenueNumber {
    id: number;
    name: string;
    venueId: number;
    venueName: string;
    deptId: number;
    status: number;
    statusName: string | null;
    openTime: string;
    closeTime: string;
    prices: Price[];
  }

  interface ScheduleItem {
    id: number;
    name: string;
    deptId: number;
    deptName: string | null;
    description: string;
    imagePaths: string;
    status: number;
    statusName: string | null;
    venueNumbers: VenueNumber[];
  }
  interface Reservation {
    id?: number;
    reservationNumber: string;
    venueId: number;
    venueNumberId: number;
    reservationDate: string;
    startTime: string;
    endTime: string;
    userId: number;
    contactName: string;
    contactPhone: string;
    reservationType: number;
    price: number;
    status: number; // 状态：0-待支付，1-已支付，2-已取消，3-已完成
    paymentMethod: 'wxpay' | 'alipay' | 'cash' | 'card' | 'other';  // 支付方式：wxpay-微信支付，alipay-支付宝，cash-现金，card-刷卡，other-其他
    remark: string;

  }
}
