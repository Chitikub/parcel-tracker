// กำหนด type ของ สถานะของพัสดุ
export type ParcelStatus = 'IN_TRANSIT' | 'PENDING' | 'DELIVERED';

// กำหนด type ของข้อมูล
export interface Parcel {
    id: string;
    receiverName: string;
    weight:number;
    status: ParcelStatus;
}

export function getNextStatus(status: ParcelStatus): ParcelStatus | null {
  if (status === 'PENDING') return 'IN_TRANSIT'
  if (status === 'IN_TRANSIT') return 'DELIVERED'
  return null
}

// สร้าง mock data สำหรับพัสดุ
export const mockData: Parcel[] = [
    {
    id: 'FD-1001',
    receiverName: 'สมชาย ใจดี',
    weight: 1.2,
    status: 'PENDING',
  },
  {
    id: 'FD-1002',
    receiverName: 'วิภาดา รัตนกุล',
    weight: 3.5,
    status: 'IN_TRANSIT',
  },
  {
    id: 'FD-1003',
    receiverName: 'กิตติศักดิ์ พงษ์พาณิชย์',
    weight: 0.8,
    status: 'DELIVERED',
  },
  {
    id: 'FD-1004',
    receiverName: 'นภาพร สุขสวัสดิ์',
    weight: 5.0,
    status: 'PENDING',
  },
  {
    id: 'FD-1005',
    receiverName: 'ธนากร เจริญรุ่ง',
    weight: 2.4,
    status: 'IN_TRANSIT',
  },
  {
    id: 'FD-1006',
    receiverName: 'พิมพ์ชนก วงศ์สุวรรณ',
    weight: 10.5,
    status: 'PENDING',
  },
]