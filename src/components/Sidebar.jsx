import React, { useState } from 'react'
import {
  LayoutDashboard,
  ShoppingCart,
  TrendingUp,
  Megaphone,
  Users,
  Package,
  Calendar,
  User,
  CheckSquare,
  FileText,
  Table as TableIcon,
  FileJson,
  ChevronDown,
  Menu,
  X
} from 'lucide-react'

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const [expandedMenu, setExpandedMenu] = useState('Dashboard')

  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, badge: null },
    {
      label: 'eCommerce',
      icon: ShoppingCart,
      submenu: [
        { label: 'Analytics', badge: '' },
        { label: 'Marketing', badge: '' },
        { label: 'CRM', badge: '' },
        { label: 'Stocks', badge: '' },
      ]
    },
    { label: 'Calendar', icon: Calendar },
    { label: 'Profile', icon: User },
    { label: 'Tasks', icon: CheckSquare },
    { label: 'Forms', icon: FileText },
    { label: 'Tables', icon: TableIcon },
    { label: 'Pages', icon: FileJson },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div className={`${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0 fixed md:relative w-64 h-screen bg-gradient-to-b from-dark to-[#232d3f] text-white p-6 transition-transform duration-300 z-40 overflow-y-auto`}>
        
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10 pt-4 md:pt-0">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center font-bold text-lg">
            N
          </div>
          <div>
            <h1 className="font-bold text-lg">Admin</h1>
            <p className="text-xs text-gray-400">Dashboard</p>
          </div>
        </div>

        {/* Menu Section */}
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
            MAIN MENU
          </p>

          {menuItems.map((item) => (
            <div key={item.label}>
              <button
                onClick={() => setExpandedMenu(expandedMenu === item.label ? null : item.label)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg mb-2 transition-all ${
                  expandedMenu === item.label
                    ? 'bg-primary/20 text-primary'
                    : 'text-gray-300 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon && <item.icon size={20} />}
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.submenu && (
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      expandedMenu === item.label ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </button>

              {/* Submenu */}
              {item.submenu && expandedMenu === item.label && (
                <div className="ml-4 mb-2 border-l border-gray-600">
                  {item.submenu.map((subitem) => (
                    <button
                      key={subitem.label}
                      className="w-full text-left px-4 py-2 text-gray-300 text-sm hover:text-primary transition-colors flex justify-between items-center"
                    >
                      <span>{subitem.label}</span>
                      {subitem.badge && (
                        <span className="bg-primary/30 text-primary text-xs px-2 py-1 rounded">
                          {subitem.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-30"
        />
      )}
    </>
  )
}
