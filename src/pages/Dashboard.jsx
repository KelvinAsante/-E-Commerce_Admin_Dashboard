import React from 'react'
import StatCard from '../components/StatCard'
import Charts from '../components/Charts'
import { Eye, DollarSign, Package, Users } from 'lucide-react'

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Eye}
          label="Total Views"
          value="3.5K"
          change="0.43%"
          isPositive={true}
        />
        <StatCard
          icon={DollarSign}
          label="Total Profit"
          value="$4.2K"
          change="4.35%"
          isPositive={true}
        />
        <StatCard
          icon={Package}
          label="Total Products"
          value="3.5K"
          change="2.59%"
          isPositive={true}
        />
        <StatCard
          icon={Users}
          label="Total Users"
          value="3.5K"
          change="0.95%"
          isPositive={false}
        />
      </div>

      {/* Charts */}
      <Charts />

      {/* Recent Activity / Footer Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-dark mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center gap-4 pb-4 border-b last:border-b-0">
              <div className="w-10 h-10 bg-light rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-primary/20 rounded"></div>
              </div>
              <div className="flex-1">
                <p className="font-medium text-dark">Order #{1000 + item}</p>
                <p className="text-sm text-gray-500">Completed successfully</p>
              </div>
              <span className="text-xs text-gray-400">2 hours ago</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
