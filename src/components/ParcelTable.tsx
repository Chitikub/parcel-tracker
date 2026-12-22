import React from 'react'

export default function ParcelTable() {
  return (
    <div className="mx-auto mt-8 max-w-5xl overflow-x-auto rounded-2xl border border-slate-200/80 shadow-sm">
        <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
        <th className="py-3 px-4 text-sm font-semibold text-slate-600">รหัสพัสดุ</th>
        <th className="py-3 px-8 text-sm font-semibold text-slate-600">ชื่อผู้รับ</th>
        <th className="py-3 px-12 text-sm font-semibold text-slate-600 text-right">น้ำหนัก (กก.)</th>
        <th className="py-3 px-8 text-sm font-semibold text-slate-600 text-right">ค่าส่ง (บาท)</th>
        <th className="py-3 px-12 text-sm font-semibold text-slate-600 text-center">สถานะ</th>
        <th className="py-3 px-12 text-sm font-semibold text-slate-600 text-right">การดำเนินการ</th>
      </tr>
        </thead>
        
        <tbody className="divide-y divide-slate-100 ">
        <tr className="hover:bg-slate-50/50">
        
            </tr>
        </tbody>
</table>
    </div>
  )
}

