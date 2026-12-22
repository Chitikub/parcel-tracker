import React, { useCallback } from 'react'
import { useState, useEffect } from 'react'
import { Package } from 'lucide-react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import Searchbar from './components/Searchbar'
import ParcelTable from './components/ParcelTable'
import { mockData, type Parcel } from './data/mockdata'
import { LoaderCircle, RefreshCwOff  } from 'lucide-react'

export default function App() {
const [parcels, setParcels] = useState<Parcel[]>([])
const [isLoading, setIsLoading] = useState(true)
const [error, setError] = useState<Error | null>(null)

const loadData = useCallback (async (simulateError = false) => {
  setIsLoading(true)
  setError(null)

  try {
    await new Promise((resolve) => setTimeout(resolve, 800))
    if (simulateError) {
      throw new Error('โหลดข้อมูลไม่สำเร็จ')
    }

    setParcels(mockData)
  } catch (err) {
    setError(err instanceof Error ? err : new Error('โหลดข้อมูลไม่สำเร็จ'))
  } finally {
    setIsLoading(false)
  }
},[])

useEffect(() => {
  loadData()
}, [loadData])

const counts = {
  total: parcels.length,
  pending: parcels.filter((parcel) => parcel.status === 'PENDING').length,
  inTransit: parcels.filter((parcel) => parcel.status === 'IN_TRANSIT').length,
  delivered: parcels.filter((parcel) => parcel.status === 'DELIVERED').length,
}

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
        <Header 
        onRefresh={() => loadData()}
        onSimulateError={() => void loadData(true)}
         />
        <Dashboard counts={counts} />
        <Searchbar />
        {isLoading ? (
  <div className="mx-auto mt-8 flex max-w-5xl items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-8">
    <div className="mx-auto mt-8 flex max-w-5xl items-center justify-center gap-3  border-slate-200 bg-white p-40">
  <div className="flex flex-col items-center gap-3">
  <LoaderCircle className="size-12 animate-spin text-green-600" />
  <p className="text-slate-600 text-lg">กำลังโหลดข้อมูลพัสดุ...</p>
  </div>
  </div>
</div>
) : error ? (
  <div className="mx-auto mt-8 flex max-w-5xl items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-40">
    <div className="flex flex-col items-center gap-3">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-100 text-white">
    <RefreshCwOff className="size-6 text-red-500" />
    </div>
    <p className="text-red-500 font-medium">โหลดข้อมูลไม่สำเร็จ</p>
    </div>
  </div>
) : (
  <ParcelTable parcels={parcels} />
)}
      </main>
      
  )
}

