import React from 'react'
import { Search, Bell, Settings, Moon, User } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark">Dashboard</h1>
          <p className="text-sm text-gray-500">Welcome Back</p>
        </div>

        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <div className="hidden sm:flex items-center bg-light rounded-lg px-4 py-2 max-w-xs">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent ml-2 outline-none text-sm w-full"
            />
          </div>

          {/* Icons */}
          <button className="p-2 hover:bg-light rounded-lg transition">
            <Settings size={20} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-light rounded-lg transition">
            <Moon size={20} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-light rounded-lg transition relative">
            <Bell size={20} className="text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right">
              <p className="font-medium text-sm">Kelvin</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
              JS
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
