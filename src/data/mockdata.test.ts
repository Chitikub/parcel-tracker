import { describe, expect, it } from '@jest/globals'
import { getNextStatus } from '../data/mockdata'

describe('เปลี่ยนสถานะของพัสดุ', () => {
  it('เลื่อนจาก PENDING ไป IN_TRANSIT', () => {
    expect(getNextStatus('PENDING')).toBe('IN_TRANSIT')
  })

  it('เลื่อนจาก IN_TRANSIT ไป DELIVERED', () => {
    expect(getNextStatus('IN_TRANSIT')).toBe('DELIVERED')
  })

  it('ไม่เลื่อนต่อเมื่อ DELIVERED แล้ว', () => {
    expect(getNextStatus('DELIVERED')).toBeNull()
  })
})