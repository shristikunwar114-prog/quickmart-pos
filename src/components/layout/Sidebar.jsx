import { NavLink } from 'react-router-dom'
import {
  ShoppingCart, Package, Tag, Receipt, RotateCcw,
  BarChart2, Users, Kanban, Settings, Store
} from 'lucide-react'

const navItems = [
  { to: '/', icon: ShoppingCart, label: 'POS', end: true },
  { to: '/products', icon: Package, label: 'Products' },
  { to: '/categories', icon: Tag, label: 'Categories' },
  { to: '/transactions', icon: Receipt, label: 'Transactions' },
  { to: '/refunds', icon: RotateCcw, label: 'Refunds' },
  { to: '/reports', icon: BarChart2, label: 'Reports' },
  { to: '/customers', icon: Users, label: 'Customers' },
  { to: '/projects', icon: Kanban, label: 'Projects' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="w-16 bg-slate-950 flex flex-col items-center py-3 border-r border-slate-800 shrink-0 h-full">
      {/* logo */}
      <div className="mb-4 flex flex-col items-center">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center mb-1">
          <Store size={20} className="text-white" />
        </div>
      </div>

      <nav className="flex flex-col gap-1 flex-1 w-full px-2">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-lg text-xs font-medium transition-all
               ${isActive
                 ? 'bg-indigo-600 text-white'
                 : 'text-slate-400 hover:text-white hover:bg-slate-800'}`
            }
            title={label}
          >
            <Icon size={18} />
            <span className="text-[9px] leading-none">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
