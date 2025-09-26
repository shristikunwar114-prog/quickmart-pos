import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line, CartesianGrid,
} from 'recharts'
import { TrendingUp, ShoppingBag, DollarSign, Users, RotateCcw } from 'lucide-react'
import useStore from '../store/useStore'

const fmt = (n) => `$${(+n || 0).toFixed(2)}`

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899']

export default function ReportsPage() {
  const { transactions, products, customers, categories } = useStore()
  const [range, setRange] = useState('30')

  const now = new Date()
  const rangeMs = parseInt(range) * 24 * 60 * 60 * 1000
  const cutoff = new Date(now - rangeMs)

  const inRange = transactions.filter(t => new Date(t.date) >= cutoff)
  const completed = inRange.filter(t => t.status === 'completed')

  const totalRevenue = completed.reduce((s, t) => s + t.total, 0)
  const totalOrders = completed.length
  const avgOrder = totalOrders ? totalRevenue / totalOrders : 0
  const totalRefunds = inRange.filter(t => t.status === 'refunded').length
  const totalCustomers = customers.length

  // daily sales for bar chart - last N days
  const days = parseInt(range) <= 14 ? parseInt(range) : 14
  const dailyData = Array.from({ length: days }, (_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() - (days - 1 - i))
    const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    const dayStart = new Date(d.setHours(0, 0, 0, 0))
    const dayEnd = new Date(d.setHours(23, 59, 59, 999))
    const sales = completed
      .filter(t => {
        const td = new Date(t.date)
        return td >= dayStart && td <= dayEnd
      })
      .reduce((s, t) => s + t.total, 0)
    return { label, sales: +sales.toFixed(2) }
  })

  // top products
  const productSales = {}
  completed.forEach(t => {
    t.items.forEach(item => {
      if (!productSales[item.name]) productSales[item.name] = { name: item.name, qty: 0, revenue: 0 }
      productSales[item.name].qty += item.qty
      productSales[item.name].revenue += item.price * item.qty
    })
  })
  const topProducts = Object.values(productSales).sort((a, b) => b.revenue - a.revenue).slice(0, 8)

  // sales by category
  const catSales = {}
  completed.forEach(t => {
    t.items.forEach(item => {
      const product = products.find(p => p.id === item.productId)
      const catId = product?.category
      const cat = categories.find(c => c.id === catId)
      const label = cat ? `${cat.icon} ${cat.name}` : 'Other'
      if (!catSales[label]) catSales[label] = 0
      catSales[label] += item.price * item.qty
    })
  })
  const catData = Object.entries(catSales).map(([name, value]) => ({
    name, value: +value.toFixed(2)
  })).sort((a, b) => b.value - a.value)

  const StatCard = ({ icon: Icon, label, value, color, sub }) => (
    <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm">{label}</p>
          <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
          {sub && <p className="text-slate-500 text-xs mt-1">{sub}</p>}
        </div>
        <div className={`p-2.5 rounded-xl bg-slate-700`}>
          <Icon size={20} className={color} />
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex flex-col h-full bg-slate-900">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 shrink-0">
        <div>
          <h1 className="text-white font-bold text-xl">Reports & Analytics</h1>
          <p className="text-slate-400 text-sm">Business overview</p>
        </div>
        <select
          value={range}
          onChange={e => setRange(e.target.value)}
          className="bg-slate-800 text-white text-sm px-3 py-2 rounded-lg border border-slate-700 focus:outline-none"
        >
          <option value="7">Last 7 days</option>
          <option value="14">Last 14 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
        </select>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* stat cards */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard icon={DollarSign} label="Total Revenue" value={fmt(totalRevenue)} color="text-green-400" sub={`${totalOrders} transactions`} />
          <StatCard icon={ShoppingBag} label="Orders" value={totalOrders} color="text-indigo-400" sub={`Avg: ${fmt(avgOrder)}`} />
          <StatCard icon={RotateCcw} label="Refunds" value={totalRefunds} color="text-red-400" />
          <StatCard icon={Users} label="Customers" value={totalCustomers} color="text-amber-400" sub="total registered" />
        </div>

        {/* daily sales chart */}
        <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
          <h3 className="text-white font-semibold mb-4">Daily Sales</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailyData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
                labelStyle={{ color: '#94a3b8' }}
                formatter={(v) => [fmt(v), 'Sales']}
              />
              <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* top products */}
          <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
            <h3 className="text-white font-semibold mb-4">Top Products</h3>
            {topProducts.length === 0 ? (
              <p className="text-slate-500 text-sm text-center py-8">No sales data</p>
            ) : (
              <div className="space-y-3">
                {topProducts.map((p, i) => {
                  const maxRev = topProducts[0].revenue
                  const pct = maxRev ? (p.revenue / maxRev) * 100 : 0
                  return (
                    <div key={p.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white font-medium">
                          <span className="text-slate-500 mr-2">#{i + 1}</span>{p.name}
                        </span>
                        <div className="text-right">
                          <span className="text-green-400 font-semibold">{fmt(p.revenue)}</span>
                          <span className="text-slate-500 text-xs ml-2">×{p.qty}</span>
                        </div>
                      </div>
                      <div className="h-1.5 bg-slate-700 rounded-full">
                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* sales by category pie */}
          <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
            <h3 className="text-white font-semibold mb-4">Sales by Category</h3>
            {catData.length === 0 ? (
              <p className="text-slate-500 text-sm text-center py-8">No sales data</p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={catData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {catData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
                    formatter={(v) => [fmt(v), 'Revenue']}
                  />
                  <Legend
                    formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 12 }}>{v}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* revenue summary */}
        <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
          <h3 className="text-white font-semibold mb-4">Revenue Summary</h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Gross Sales', value: fmt(totalRevenue) },
              { label: 'Total Tax Collected', value: fmt(completed.reduce((s, t) => s + t.tax, 0)) },
              { label: 'Total Discounts', value: fmt(completed.reduce((s, t) => s + t.discount, 0)) },
            ].map(item => (
              <div key={item.label} className="bg-slate-700 rounded-lg p-4 text-center">
                <p className="text-slate-400 text-xs mb-1">{item.label}</p>
                <p className="text-white font-bold text-lg">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
