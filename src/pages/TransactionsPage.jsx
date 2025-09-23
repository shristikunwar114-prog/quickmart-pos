import { useState } from 'react'
import { Search, X, Eye, RotateCcw, Receipt } from 'lucide-react'
import useStore from '../store/useStore'
import { useNavigate } from 'react-router-dom'

const fmt = (n) => `$${(+n || 0).toFixed(2)}`

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export default function TransactionsPage() {
  const { transactions, settings } = useStore()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterMethod, setFilterMethod] = useState('all')
  const [selectedTxn, setSelectedTxn] = useState(null)

  const filtered = transactions.filter(t => {
    const matchSearch = t.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'all' || t.status === filterStatus
    const matchMethod = filterMethod === 'all' || t.payment?.method === filterMethod
    return matchSearch && matchStatus && matchMethod
  })

  const totalRevenue = filtered
    .filter(t => t.status === 'completed')
    .reduce((s, t) => s + t.total, 0)

  const statusBadge = (status) => {
    const map = {
      completed: 'bg-green-900/40 text-green-400',
      refunded: 'bg-red-900/40 text-red-400',
      partial_refund: 'bg-amber-900/40 text-amber-400',
    }
    return map[status] || 'bg-slate-700 text-slate-400'
  }

  return (
    <div className="flex flex-col h-full bg-slate-900">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 shrink-0">
        <div>
          <h1 className="text-white font-bold text-xl">Transactions</h1>
          <p className="text-slate-400 text-sm">{filtered.length} records · Revenue: {fmt(totalRevenue)}</p>
        </div>
      </div>

      {/* filters */}
      <div className="flex items-center gap-3 px-6 py-3 border-b border-slate-800 shrink-0 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search by transaction ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-slate-800 text-white pl-9 pr-3 py-2 rounded-lg text-sm border border-slate-700 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="bg-slate-800 text-white text-sm px-3 py-2 rounded-lg border border-slate-700 focus:outline-none"
        >
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="refunded">Refunded</option>
        </select>
        <select
          value={filterMethod}
          onChange={e => setFilterMethod(e.target.value)}
          className="bg-slate-800 text-white text-sm px-3 py-2 rounded-lg border border-slate-700 focus:outline-none"
        >
          <option value="all">All Methods</option>
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="mobile">Mobile</option>
        </select>
      </div>

      {/* table */}
      <div className="flex-1 overflow-auto px-6 py-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 border-b border-slate-800">
              <th className="pb-3 font-medium">Transaction</th>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium text-center">Items</th>
              <th className="pb-3 font-medium">Method</th>
              <th className="pb-3 font-medium text-right">Total</th>
              <th className="pb-3 font-medium text-center">Status</th>
              <th className="pb-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filtered.map(t => (
              <tr key={t.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-3 font-mono text-indigo-400 text-xs">{t.id}</td>
                <td className="py-3 text-slate-300 text-xs">{formatDate(t.date)}</td>
                <td className="py-3 text-center text-slate-400">{t.items.length}</td>
                <td className="py-3">
                  <span className="capitalize text-slate-300">{t.payment?.method}</span>
                </td>
                <td className="py-3 text-right text-green-400 font-semibold">{fmt(t.total)}</td>
                <td className="py-3 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusBadge(t.status)}`}>
                    {t.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => setSelectedTxn(t)}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                      title="View details"
                    >
                      <Eye size={14} />
                    </button>
                    {t.status === 'completed' && (
                      <button
                        onClick={() => navigate('/refunds', { state: { txnId: t.id } })}
                        className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-amber-900/20 rounded-lg transition-colors"
                        title="Process refund"
                      >
                        <RotateCcw size={14} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center h-48 text-slate-500">
            <Receipt size={40} className="mb-2 opacity-30" />
            <p>No transactions found</p>
          </div>
        )}
      </div>

      {/* transaction detail modal */}
      {selectedTxn && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl w-full max-w-md border border-slate-700">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <div>
                <h3 className="text-white font-bold">{selectedTxn.id}</h3>
                <p className="text-slate-400 text-xs mt-0.5">{formatDate(selectedTxn.date)}</p>
              </div>
              <button onClick={() => setSelectedTxn(null)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 space-y-3 overflow-y-auto max-h-[60vh]">
              {selectedTxn.items.map((item, i) => (
                <div key={i} className="flex justify-between items-start">
                  <div>
                    <p className="text-white text-sm font-medium">{item.name}</p>
                    <p className="text-slate-400 text-xs">{fmt(item.price)} × {item.qty}</p>
                  </div>
                  <span className="text-white font-semibold text-sm">{fmt(item.price * item.qty)}</span>
                </div>
              ))}
              <div className="border-t border-slate-700 pt-3 space-y-1.5">
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Subtotal</span><span className="text-white">{fmt(selectedTxn.subtotal)}</span>
                </div>
                {selectedTxn.tax > 0 && (
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>Tax</span><span className="text-white">{fmt(selectedTxn.tax)}</span>
                  </div>
                )}
                {selectedTxn.discount > 0 && (
                  <div className="flex justify-between text-sm text-green-400">
                    <span>Discount</span><span>-{fmt(selectedTxn.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-white pt-1 border-t border-slate-700">
                  <span>Total</span><span className="text-green-400">{fmt(selectedTxn.total)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Payment</span>
                  <span className="text-white capitalize">{selectedTxn.payment?.method} · {fmt(selectedTxn.payment?.amount)}</span>
                </div>
                {selectedTxn.payment?.change > 0 && (
                  <div className="flex justify-between text-sm text-amber-400">
                    <span>Change</span><span>{fmt(selectedTxn.payment?.change)}</span>
                  </div>
                )}
              </div>
              {selectedTxn.note && (
                <div className="bg-slate-800 rounded-lg p-3">
                  <p className="text-slate-400 text-xs">Note: {selectedTxn.note}</p>
                </div>
              )}
            </div>
            <div className="px-5 py-4 border-t border-slate-800">
              <button onClick={() => setSelectedTxn(null)} className="w-full py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-semibold">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
