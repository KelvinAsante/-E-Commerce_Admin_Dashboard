import React from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts'
import { ChevronDown } from 'lucide-react'

const paymentData = [
  { month: 'Jan', amount1: 10, amount2: 5 },
  { month: 'Feb', amount1: 20, amount2: 15 },
  { month: 'Mar', amount1: 35, amount2: 25 },
  { month: 'Apr', amount1: 40, amount2: 35 },
  { month: 'May', amount1: 60, amount2: 45 },
  { month: 'Jun', amount1: 75, amount2: 55 },
  { month: 'Jul', amount1: 80, amount2: 70 },
  { month: 'Aug', amount1: 85, amount2: 75 },
  { month: 'Sep', amount1: 70, amount2: 65 },
  { month: 'Oct', amount1: 75, amount2: 60 },
  { month: 'Nov', amount1: 90, amount2: 80 },
  { month: 'Dec', amount1: 95, amount2: 85 },
]

const profitData = [
  { day: 'Sat', sales: 55, revenue: 40 },
  { day: 'Sun', sales: 60, revenue: 45 },
  { day: 'Mon', sales: 70, revenue: 55 },
  { day: 'Tue', sales: 65, revenue: 50 },
  { day: 'Wed', sales: 75, revenue: 60 },
  { day: 'Thu', sales: 80, revenue: 70 },
  { day: 'Fri', sales: 85, revenue: 75 },
]

export default function Charts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Payments Overview */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-dark">Payments Overview</h3>
          </div>
          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-dark transition">
            Monthly
            <ChevronDown size={16} />
          </button>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={paymentData}>
            <defs>
              <linearGradient id="color1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6C5CE7" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6C5CE7" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="color2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00B4D8" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00B4D8" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="month" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="amount1"
              stroke="#6C5CE7"
              fillOpacity={1}
              fill="url(#color1)"
            />
            <Area
              type="monotone"
              dataKey="amount2"
              stroke="#00B4D8"
              fillOpacity={1}
              fill="url(#color2)"
            />
          </AreaChart>
        </ResponsiveContainer>

        <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t">
          <div>
            <p className="text-sm text-gray-600">Received Amount</p>
            <p className="text-xl font-bold text-dark">$580.00</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Due Amount</p>
            <p className="text-xl font-bold text-dark">$628.00</p>
          </div>
        </div>
      </div>

      {/* Profit This Week */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-dark">Profit this week</h3>
          </div>
          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-dark transition">
            This Week
            <ChevronDown size={16} />
          </button>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={profitData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="day" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#5B3FFF" radius={[8, 8, 0, 0]} />
            <Bar dataKey="revenue" fill="#00B4D8" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
