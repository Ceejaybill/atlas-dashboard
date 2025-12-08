'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import MetricCard from '../components/MetricCard'

// Chart component (client-side only)
const Chart = dynamic(() => import('../components/Chart.client'), { ssr: false })

interface DataType {
  lastMinute: { tx_count: number; tx_volume: number; avg_value: number }
  timeseries: { minute: string; tx_volume: number }[]
  alerts: { id: number; message: string; created_at: string }[]
}

export default function Dashboard() {
  const [data, setData] = useState<DataType | null>(null)

  useEffect(() => {
    fetch('/api/mock')
      .then(res => res.json())
      .then(json => setData(json))
  }, [])

  if (!data)
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500 text-lg">
        Loading dashboard data...
      </div>
    )

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Main Dashboard Content */}
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard
            title="Last Minute Volume"
            value={`$${data.lastMinute.tx_volume}`}
            gradient="from-green-500 to-green-700"
            icon="💰"
            textColor="text-black"
          />
          <MetricCard
            title="Transactions"
            value={data.lastMinute.tx_count}
            gradient="from-blue-500 to-blue-700"
            icon="🔄"
            textColor="text-black"
          />
          <MetricCard
            title="Average Value"
            value={`$${data.lastMinute.avg_value}`}
            gradient="from-purple-500 to-purple-700"
            icon="📊"
            textColor="text-black"
          />
        </div>

        {/* Chart Section */}
        <section className="bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">Volume Over Time</h2>
          <Chart timeseries={data.timeseries} />
        </section>

        {/* Alerts Section */}
        <section className="bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">Recent Alerts</h2>
          <div className="divide-y divide-gray-200">
            {data.alerts.map(alert => (
              <div key={alert.id} className="py-3">
                <div className="text-gray-800 font-medium">{alert.message}</div>
                <div className="text-sm text-gray-500 mt-1">
                  {new Date(alert.created_at).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
