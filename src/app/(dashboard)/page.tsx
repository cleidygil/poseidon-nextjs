'use client'

import { Calendar } from '@/components/calendar/calendar'
import { ClientList } from '@/components/clients/client-list'
import { StatsCards } from '@/components/dashboard/stats-cards'

const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Bienvenido a tu panel de control</p>
      </div>

      {/* <StatsCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Calendar />
        </div>
        <div className="lg:col-span-1">
          <ClientList />
        </div>
      </div> */}
    </div>
  )
}
export default DashboardPage