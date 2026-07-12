import React from 'react'
import { Eye, DollarSign, Package, Users, TrendingUp } from 'lucide-react'

export default function StatCard({ icon: Icon, label, value, change, isPositive }) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-600 text-sm mb-2">{label}</p>
          <h3 className="text-2xl font-bold text-dark">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${
          Icon === Eye ? 'bg-success/10' :
          Icon === DollarSign ? 'bg-warning/10' :
          Icon === Package ? 'bg-primary/10' :
          'bg-accent/10'
        }`}>
          <Icon className={`${
            Icon === Eye ? 'text-success' :
            Icon === DollarSign ? 'text-warning' :
            Icon === Package ? 'text-primary' :
            'text-accent'
          }`} size={24} />
        </div>
      </div>
      <div className={`mt-4 flex items-center gap-1 text-sm font-medium ${
        isPositive ? 'text-success' : 'text-danger'
      }`}>
        <TrendingUp size={16} className={isPositive ? '' : 'rotate-180'} />
        <span>{change}</span>
      </div>
    </div>
  )
}
