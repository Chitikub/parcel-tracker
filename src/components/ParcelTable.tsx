import React from 'react'
import { useState, useEffect } from 'react'
import type { Parcel } from '../data/mockdata'

type Props = {
  parcels: Parcel[]
}

const statusColors: Record<Parcel['status'], string> = {
  PENDING: 'bg-amber-100 text-amber-800',
  IN_TRANSIT: 'bg-blue-100 text-blue-800',
  DELIVERED: 'bg-green-100 text-green-800',
}

const statusLabels: Record<Parcel['status'], string> = {
  PENDING: 'รอจัดส่ง',
  IN_TRANSIT: 'กำลังขนส่ง',
  DELIVERED: 'จัดส่งสำเร็จ',
}

const actionColors: Record<Parcel['status'], string> = {
  PENDING: 'bg-amber-500 hover:bg-amber-600',
  IN_TRANSIT: 'bg-blue-600 hover:bg-blue-700',
  DELIVERED: 'bg-green-400 cursor-not-allowed',
}

export default function ParcelTable({ parcels, onAdvanceStatus }: Props & { onAdvanceStatus: (id: string) => void }) {


  useEffect(() => {
    
}, [])

  return (
    <div className="mx-auto mt-8 max-w-5xl overflow-x-auto rounded-2xl border border-slate-200/80 shadow-sm">
        <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
        <th className="py-3 px-4 text-sm font-semibold text-slate-600">รหัสพัสดุ</th>
        <th className="py-3 px-8 text-sm font-semibold text-slate-600">ชื่อผู้รับ</th>
        <th className="py-3 px-12 text-sm font-semibold text-slate-600 text-right">น้ำหนัก (กก.)</th>
        <th className="py-3 px-12 text-sm font-semibold text-slate-600 text-center">สถานะ</th>
        <th className="py-3 px-12 text-sm font-semibold text-slate-600 text-right">การดำเนินการ</th>
      </tr>
        </thead>
        
        <tbody className="divide-y divide-slate-100 ">
            {parcels.map((parcel) => (
                <tr key={parcel.id} className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 text-sm text-slate-600">{parcel.id}</td>
                    <td className="py-3 px-8 text-sm text-slate-600">{parcel.receiverName}</td>
                    <td className="py-3 px-12 text-sm text-slate-600 text-right">{parcel.weight}</td>
                    <td className="py-3 px-12 text-sm text-slate-600 text-center">
                        <span className={`inline-flex items-center justify-center px-2 py-1 text-xs font-semibold rounded-full ${statusColors[parcel.status]}`}>
                            {statusLabels[parcel.status]}
                        </span>
                    </td>
                    <td className="py-3 px-12 text-sm text-slate-600 text-right ">
                        <button 
                           className={`rounded-full px-4 py-2 text-sm font-semibold text-white transition ${actionColors[parcel.status]}`}
                            onClick={() => onAdvanceStatus(parcel.id)}
                        >
                            {parcel.status === 'PENDING' && 'เริ่มจัดส่ง'}
                            {parcel.status === 'IN_TRANSIT' && 'จัดส่งสำเร็จ'}
                            {parcel.status === 'DELIVERED' && 'เสร็จสิ้น'}
                        </button>
                    </td>
                </tr>
            ))}
        </tbody>
</table>
    </div>
  )
}

