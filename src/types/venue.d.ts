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
}
