import React from 'react'

export default function Searchbar() {
  return (
    <div className="mx-auto max-w-5xl mt-8">
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:flex-row sm:justify-between">
        <input type="text" placeholder="ค้นหารหัสพัสดุ" className="w-full max-w-80 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <div className="flex flex-wrap items-center justify-center gap-2">
        <button className=" filter-btn px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition cursor-pointer bg-slate-100 text-slate-600 hover:bg-slate-200">
          ทั้งหมด
        </button>
        <button className="filter-btn px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition cursor-pointer bg-slate-100 text-slate-600 hover:bg-slate-200">
          รอจัดส่ง
        </button>
        <button className="filter-btn px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition cursor-pointer bg-slate-100 text-slate-600 hover:bg-slate-200">
          กำลังขนส่ง
        </button>
        <button className="filter-btn px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition cursor-pointer bg-slate-100 text-slate-600 hover:bg-slate-200">
          จัดส่งสำเร็จ
        </button>
        </div>
    </div>
    </div>
  )
}

