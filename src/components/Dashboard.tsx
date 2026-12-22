import React from 'react'

export default function Dashboard({ counts }: { counts: any }) {
  return (
      <div className="flex flex-wrap gap-4 items-center justify-center">
                  <div className="h-20 w-60 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                      <p className="text-xs font-bold text-black-500 uppercase tracking-wider ">จำนวนพัสดุทั้งหมด</p>
                      <p className="text-lg font-semibold text-slate-700">{counts.total} ชิ้น</p>
                  </div>
                      
                  </div>
                  <div className="h-20 w-60 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-bold text-orange-500 uppercase tracking-wider ">รอจัดส่ง</p>
                      <p className="text-lg font-semibold text-slate-700">{counts.pending} ชิ้น</p>
                  </div>
                  </div>
                  <div className="h-20 w-60 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-bold text-blue-500 uppercase tracking-wider ">กำลังขนส่ง</p>
                      <p className="text-lg font-semibold text-slate-700">{counts.inTransit} ชิ้น</p>
                  </div>
                  </div>
                  <div className="h-20 w-60 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-bold text-green-500 uppercase tracking-wider ">จัดส่งสำเร็จ</p>
                      <p className="text-lg font-semibold text-slate-700">{counts.delivered} ชิ้น</p>
                  </div>
                  </div>
                </div>
  )
}

