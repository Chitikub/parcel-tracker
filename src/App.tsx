import React from 'react'
import { useState, useEffect } from 'react'
import { Package } from 'lucide-react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import Searchbar from './components/Searchbar'
import ParcelTable from './components/ParcelTable'
import { mockData, type Parcel } from './data/mockdata'

export default function App() {


  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
        <Header />
        <Dashboard />
        <Searchbar />
        <ParcelTable parcels={mockData} />
      </main>
      
  )
}

