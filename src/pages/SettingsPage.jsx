import { useState } from 'react'
import { Save, Store, DollarSign, Receipt, Bell, Trash2, AlertTriangle } from 'lucide-react'
import useStore from '../store/useStore'

export default function SettingsPage() {
  const { settings, updateSettings, products } = useStore()
  const [form, setForm] = useState({ ...settings })
  const [saved, setSaved] = useState(false)
  const [showReset, setShowReset] = useState(false)

  const setField = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleSave = (e) => {
    e.preventDefault()
    updateSettings(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const lowStock = products.filter(p => p.stock > 0 && p.stock <= form.lowStockThreshold)

  return (
    <div className="flex flex-col h-full bg-slate-900">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 shrink-0">
        <div>
          <h1 className="text-white font-bold text-xl">Settings</h1>
          <p className="text-slate-400 text-sm">Store configuration</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all
            ${saved ? 'bg-green-600 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white'}`}
        >
          <Save size={15} />
          {saved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>

      <form onSubmit={handleSave} className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        {/* store info */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-700 bg-slate-800/80">
            <Store size={16} className="text-indigo-400" />
            <h2 className="text-white font-semibold text-sm">Store Information</h2>
          </div>
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-slate-400 text-xs mb-1">Store Name</label>
              <input
                value={form.storeName}
                onChange={e => setField('storeName', e.target.value)}
                className="w-full bg-slate-700 text-white px-3 py-2.5 rounded-lg border border-slate-600 focus:outline-none focus:border-indigo-500 text-sm"
                placeholder="Your store name"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">Address</label>
              <input
                value={form.storeAddress}
                onChange={e => setField('storeAddress', e.target.value)}
                className="w-full bg-slate-700 text-white px-3 py-2.5 rounded-lg border border-slate-600 focus:outline-none focus:border-indigo-500 text-sm"
                placeholder="Store address"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1">Phone Number</label>
              <input
                value={form.storePhone}
                onChange={e => setField('storePhone', e.target.value)}
                className="w-full bg-slate-700 text-white px-3 py-2.5 rounded-lg border border-slate-600 focus:outline-none focus:border-indigo-500 text-sm"
                placeholder="(555) 000-0000"
              />
            </div>
          </div>
        </section>

        {/* financial settings */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-700 bg-slate-800/80">
            <DollarSign size={16} className="text-green-400" />
            <h2 className="text-white font-semibold text-sm">Financial Settings</h2>
          </div>
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-xs mb-1">Currency Symbol</label>
                <input
                  value={form.currency}
                  onChange={e => setField('currency', e.target.value)}
                  maxLength={3}
                  className="w-full bg-slate-700 text-white px-3 py-2.5 rounded-lg border border-slate-600 focus:outline-none focus:border-indigo-500 text-sm"
                  placeholder="$"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">
                  Default Tax Rate
                  <span className="text-slate-500 ml-1">(as decimal, e.g. 0.08 = 8%)</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.001"
                    min="0"
                    max="1"
                    value={form.taxRate}
                    onChange={e => setField('taxRate', parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-700 text-white px-3 py-2.5 rounded-lg border border-slate-600 focus:outline-none focus:border-indigo-500 text-sm pr-10"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                    = {(form.taxRate * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* receipt settings */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-700 bg-slate-800/80">
            <Receipt size={16} className="text-amber-400" />
            <h2 className="text-white font-semibold text-sm">Receipt Settings</h2>
          </div>
          <div className="p-5">
            <label className="block text-slate-400 text-xs mb-1">Receipt Footer Message</label>
            <textarea
              value={form.receiptFooter}
              onChange={e => setField('receiptFooter', e.target.value)}
              rows={3}
              className="w-full bg-slate-700 text-white px-3 py-2.5 rounded-lg border border-slate-600 focus:outline-none focus:border-indigo-500 text-sm resize-none"
              placeholder="Thank you for your purchase!"
            />
          </div>
        </section>

        {/* inventory settings */}
        <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-700 bg-slate-800/80">
            <Bell size={16} className="text-blue-400" />
            <h2 className="text-white font-semibold text-sm">Inventory Alerts</h2>
          </div>
          <div className="p-5">
            <div className="mb-4">
              <label className="block text-slate-400 text-xs mb-1">Low Stock Threshold</label>
              <input
                type="number"
                min="1"
                value={form.lowStockThreshold}
                onChange={e => setField('lowStockThreshold', parseInt(e.target.value) || 10)}
                className="w-32 bg-slate-700 text-white px-3 py-2.5 rounded-lg border border-slate-600 focus:outline-none focus:border-indigo-500 text-sm"
              />
              <p className="text-slate-500 text-xs mt-1">Warn when stock falls below this number</p>
            </div>
            {lowStock.length > 0 && (
              <div className="bg-amber-900/20 border border-amber-700/40 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle size={15} className="text-amber-400" />
                  <span className="text-amber-400 font-semibold text-sm">Low Stock Alert</span>
                </div>
                <div className="space-y-1">
                  {lowStock.map(p => (
                    <div key={p.id} className="flex justify-between text-sm">
                      <span className="text-slate-300">{p.icon} {p.name}</span>
                      <span className="text-amber-400 font-semibold">{p.stock} left</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* data management */}
        <section className="bg-slate-800 rounded-xl border border-red-900/30 overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-red-900/30 bg-red-900/10">
            <Trash2 size={16} className="text-red-400" />
            <h2 className="text-red-400 font-semibold text-sm">Data Management</h2>
          </div>
          <div className="p-5">
            <p className="text-slate-400 text-sm mb-4">All data is stored locally in your browser. Clear data to reset the POS system.</p>
            <button
              type="button"
              onClick={() => setShowReset(true)}
              className="px-4 py-2 bg-red-900/30 hover:bg-red-900/50 text-red-400 rounded-lg text-sm font-semibold border border-red-800/50 transition-colors"
            >
              Clear All Data & Reset
            </button>
          </div>
        </section>

        {/* version */}
        <div className="text-center text-slate-600 text-xs pb-4">
          QuickMart POS v1.0.0 · Built with React
        </div>
      </form>

      {showReset && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl p-6 max-w-sm w-full border border-red-800/50 text-center">
            <AlertTriangle size={40} className="text-red-400 mx-auto mb-3" />
            <h3 className="text-white font-bold mb-2">Reset Everything?</h3>
            <p className="text-slate-400 text-sm mb-5">This will delete all products, transactions, and settings. This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowReset(false)} className="flex-1 py-2.5 bg-slate-700 text-white rounded-lg font-semibold text-sm">Cancel</button>
              <button
                onClick={() => {
                  localStorage.removeItem('pos-storage')
                  window.location.reload()
                }}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-lg font-semibold text-sm"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
