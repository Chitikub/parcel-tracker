import React from 'react'
import { useState, useEffect  } from 'react'
import { Package } from 'lucide-react'

export default function Header() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
                  <Package className="size-6" />
                </div>
                <div className="flex flex-col gap-1">
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Mini Parcel Tracker
                  </h1>
                  <p className="text-sm text-slate-500">
                    ระบบติดตามพัสดุ
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
              <button className="btn btn-soft btn-error">
            Error
          </button>
          <button className="btn btn-soft btn-warning">รีเฟรชข้อมูล</button>
          </div>
          </header>
          {/* dashboard UI */}
          <body className="flex flex-col gap-4" >
                <div className="flex flex-wrap gap-4 items-center justify-center">
                  <div className="h-20 w-60 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                      <p className="text-xs font-bold text-black-500 uppercase tracking-wider ">จำนวนพัสดุทั้งหมด</p>
                      <p className="text-lg font-semibold text-slate-700"> </p>
                  </div>
                      
                  </div>
                  <div className="h-20 w-60 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-bold text-orange-500 uppercase tracking-wider ">รอจัดส่ง</p>
                      <p className="text-lg font-semibold text-slate-700"> </p>
                  </div>
                  </div>
                  <div className="h-20 w-60 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-bold text-blue-500 uppercase tracking-wider ">กำลังขนส่ง</p>
                      <p className="text-lg font-semibold text-slate-700"> </p>
                  </div>
                  </div>
                  <div className="h-20 w-60 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-bold text-green-500 uppercase tracking-wider ">จัดส่งสำเร็จ</p>
                      <p className="text-lg font-semibold text-slate-700"> </p>
                  </div>
                  </div>
                </div>
          </body>
        </div>
      </main>
  )
}

