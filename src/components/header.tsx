import React from 'react'
import { useState, useEffect  } from 'react'
import { Package } from 'lucide-react'

type HeaderProps = {
  onRefresh: () => void 
  onSimulateError: () => void
}

export default function Header({ onRefresh, onSimulateError, }: HeaderProps) {
  return (
    <main className=" px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
                  <Package className="size-6" />
                </div>
                <div className="flex flex-col gap-1">
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Parcel Tracker
                  </h1>
                  <p className="text-sm text-slate-500">
                    ระบบติดตามพัสดุ
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
              <button onClick={onSimulateError} className="btn btn-soft btn-error">
            Error
          </button>
          <button  onClick={onRefresh} className="btn btn-soft btn-warning">รีเฟรชข้อมูล</button>
          </div>
          </header>
        </div>
      </main>
  )
}

