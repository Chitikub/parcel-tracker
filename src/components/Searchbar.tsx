import React from 'react'
import {Search } from 'lucide-react'

type StatusFilter = 'ALL' | 'PENDING' | 'IN_TRANSIT' | 'DELIVERED'
type SearchbarProps = {
    searchText: string
    onSearchTextChange: (text: string) => void
    statusFilter: StatusFilter
    onStatusFilterChange: (status: StatusFilter) => void
}

export default function Searchbar({ searchText, onSearchTextChange, statusFilter, onStatusFilterChange }: SearchbarProps & { statusFilter: 'ALL' | 'PENDING' | 'IN_TRANSIT' | 'DELIVERED'; onStatusFilterChange: (status: 'ALL' | 'PENDING' | 'IN_TRANSIT' | 'DELIVERED') => void }) {
  return (
    <div className="mx-auto max-w-5xl mt-8">
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:flex-row sm:justify-between">
        <div className="relative w-full max-w-120">
         <Search
    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
  />
        <input value={searchText} onChange={(e) => onSearchTextChange(e.target.value)}  placeholder="ค้นหารหัสพัสดุ" className="w-full rounded-lg border border-gray-300 bg-gray-100 py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
        <button onClick={() => onStatusFilterChange('ALL')} className={`filter-btn px-3.5 py-2 rounded-xl transition cursor-pointer ${
  statusFilter === 'ALL'
    ? 'bg-gray-500 text-white'
    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
}`}>
          ทั้งหมด
        </button>
        <button onClick={() => onStatusFilterChange('PENDING')} className={`filter-btn px-3.5 py-2 rounded-xl transition cursor-pointer ${
  statusFilter === 'PENDING'
    ? 'bg-orange-400 text-white'
    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
}`}>
          รอจัดส่ง
        </button>
        <button onClick={() => onStatusFilterChange('IN_TRANSIT')} className={`filter-btn px-3.5 py-2 rounded-xl transition cursor-pointer ${
  statusFilter === 'IN_TRANSIT'
    ? 'bg-blue-400 text-white'
    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
}`}>
          กำลังขนส่ง
        </button>
        <button onClick={() => onStatusFilterChange('DELIVERED')} className={`filter-btn px-3.5 py-2 rounded-xl transition cursor-pointer ${
  statusFilter === 'DELIVERED'
    ? 'bg-green-600 text-white'
    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
}`}>
          จัดส่งสำเร็จ
        </button>
        </div>
    </div>
    </div>
  )
}

