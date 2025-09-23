import { useState, useEffect } from 'react'
import { Search, RotateCcw, CheckCircle, X } from 'lucide-react'
import useStore from '../store/useStore'
import { useLocation } from 'react-router-dom'

const fmt = (n) => `$${(+n || 0).toFixed(2)}`

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export default function RefundPage() {
  const { transactions, refundTransaction } = useStore()
  const location = useLocation()

  const [txnSearch, setTxnSearch] = useState('')
  const [selectedTxn, setSelectedTxn] = useState(null)
  const [refundItems, setRefundItems] = useState([])
  const [reason, setReason] = useState('')
  const [done, setDone] = useState(false)
  const [lastRefund, setLastRefund] = useState(null)

  // if navigated from transactions page with a txnId
  useEffect(() => {
    if (location.state?.txnId) {
      const t = transactions.find(t => t.id === location.state.txnId)
      if (t) selectTxn(t)
    }
  }, [])

  const completedTxns = transactions.filter(t => t.status === 'completed')

  const filtered = completedTxns.filter(t =>
    t.id.toLowerCase().includes(txnSearch.toLowerCase())
  )

  const selectTxn = (t) => {
    setSelectedTxn(t)
    // default all items selected with qty=0 (not selected)
    setRefundItems(t.items.map(i => ({ ...i, refundQty: 0 })))
    setReason('')
    setDone(false)
  }

  const setItemRefundQty = (productId, qty) => {
    setRefundItems(prev => prev.map(i =>
      i.productId === productId
        ? { ...i, refundQty: Math.max(0, Math.min(i.qty, qty)) }
        : i
    ))
  }

  const selectedItems = refundItems.filter(i => i.refundQty > 0)
  const refundTotal = selectedItems.reduce((s, i) => s + i.price * i.refundQty, 0)

  const handleRefund = () => {
    if (!selectedItems.length || !reason.trim()) return
    const r = refundTransaction(
      selectedTxn.id,
      selectedItems.map(i => ({ productId: i.productId, name: i.name, price: i.price, qty: i.refundQty })),
      reason.trim()
    )
    setLastRefund(r)
    setDone(true)
  }

  const reset = () => {
    setSelectedTxn(null)
    setRefundItems([])
    setReason('')
    setDone(false)
    setLastRefund(null)
    setTxnSearch('')
  }

  return (
    <div className="flex h-full bg-slate-900 overflow-hidden">
      {/* left: transaction search */}
      <div className="w-80 border-r border-slate-800 flex flex-col">
        <div className="px-4 py-4 border-b border-slate-800 shrink-0">
          <h1 className="text-white font-bold text-xl mb-3">Refunds</h1>
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search transaction ID..."
              value={txnSearch}
              onChange={e => setTxnSearch(e.target.value)}
              className="w-full bg-slate-800 text-white pl-9 pr-3 py-2 rounded-lg text-sm border border-slate-700 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="text-slate-500 text-sm text-center mt-8">No completed transactions</p>
          ) : (
            filtered.map(t => (
              <button
                key={t.id}
                onClick={() => selectTxn(t)}
                className={`w-full text-left p-4 border-b border-slate-800 hover:bg-slate-800 transition-colors
                  ${selectedTxn?.id === t.id ? 'bg-indigo-900/30 border-l-2 border-l-indigo-500' : ''}`}
              >
                <p className="text-indigo-400 font-mono text-xs font-semibold">{t.id}</p>
                <p className="text-white text-sm mt-0.5">{fmt(t.total)}</p>
                <p className="text-slate-500 text-xs mt-0.5">{formatDate(t.date)}</p>
                <p className="text-slate-400 text-xs mt-0.5 capitalize">{t.payment?.method} · {t.items.length} items</p>
              </button>
            ))
          )}
        </div>
      </div>

      {/* right: refund form */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {!selectedTxn ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-3">
            <RotateCcw size={48} className="opacity-20" />
            <p className="text-lg">Select a transaction to refund</p>
            <p className="text-sm">Only completed transactions can be refunded</p>
          </div>
        ) : done ? (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <CheckCircle size={64} className="text-green-400" />
            <h2 className="text-white font-bold text-2xl">Refund Processed</h2>
            <p className="text-slate-400">Refund ID: <span className="text-indigo-400 font-mono">{lastRefund?.id}</span></p>
            <p className="text-green-400 font-bold text-2xl">{fmt(lastRefund?.total)}</p>
            <p className="text-slate-400 text-sm">Reason: {lastRefund?.reason}</p>
            <button onClick={reset} className="mt-4 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold">
              Process Another Refund
            </button>
          </div>
        ) : (
          <>
            <div className="px-6 py-4 border-b border-slate-800 shrink-0">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-white font-bold text-lg">Process Refund</h2>
                  <p className="text-slate-400 text-sm">Transaction: <span className="text-indigo-400 font-mono">{selectedTxn.id}</span> · {formatDate(selectedTxn.date)}</p>
                </div>
                <button onClick={reset} className="text-slate-400 hover:text-white">
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <h3 className="text-slate-400 text-sm font-medium mb-3">Select items to refund:</h3>
              <div className="space-y-2 mb-6">
                {refundItems.map(item => (
                  <div key={item.productId} className="bg-slate-800 rounded-xl p-4 flex items-center gap-4">
                    <div className="flex-1">
                      <p className="text-white font-medium">{item.name}</p>
                      <p className="text-slate-400 text-sm">{fmt(item.price)} × {item.qty} purchased</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 text-sm">Refund qty:</span>
                      <div className="flex items-center gap-1 bg-slate-700 rounded-lg overflow-hidden">
                        <button
                          onClick={() => setItemRefundQty(item.productId, item.refundQty - 1)}
                          className="w-8 h-8 flex items-center justify-center text-white hover:bg-slate-600"
                        >−</button>
                        <span className="w-8 text-center text-white font-semibold">{item.refundQty}</span>
                        <button
                          onClick={() => setItemRefundQty(item.productId, item.refundQty + 1)}
                          className="w-8 h-8 flex items-center justify-center text-white hover:bg-slate-600"
                        >+</button>
                      </div>
                      <span className="text-green-400 font-semibold w-16 text-right">
                        {item.refundQty > 0 ? fmt(item.price * item.refundQty) : '—'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-4">
                <label className="block text-slate-400 text-sm mb-2">Reason for refund *</label>
                <textarea
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  rows={3}
                  placeholder="Customer complaint, defective product, wrong item..."
                  className="w-full bg-slate-800 text-white px-4 py-3 rounded-xl border border-slate-700 focus:outline-none focus:border-indigo-500 text-sm resize-none"
                />
              </div>

              {/* refund summary */}
              <div className="bg-slate-800 rounded-xl p-4">
                <div className="flex justify-between text-sm text-slate-400 mb-1">
                  <span>Items selected</span>
                  <span className="text-white">{selectedItems.length}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-white">Refund Total</span>
                  <span className="text-red-400">{fmt(refundTotal)}</span>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-800 shrink-0">
              <button
                onClick={handleRefund}
                disabled={!selectedItems.length || !reason.trim()}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all
                  ${selectedItems.length && reason.trim()
                    ? 'bg-red-600 hover:bg-red-500 text-white'
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
              >
                Process Refund · {fmt(refundTotal)}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
