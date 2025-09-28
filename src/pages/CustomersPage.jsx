import { useState } from 'react'
import { Plus, Search, Pencil, Trash2, X, Users, Phone, Mail } from 'lucide-react'
import useStore from '../store/useStore'

const fmt = (n) => `$${(+n || 0).toFixed(2)}`

const emptyForm = { name: '', email: '', phone: '', notes: '' }

export default function CustomersPage() {
  const { customers, transactions, addCustomer, updateCustomer, deleteCustomer } = useStore()
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [viewId, setViewId] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const filtered = customers.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search)
  )

  const openAdd = () => {
    setEditId(null)
    setForm(emptyForm)
    setShowForm(true)
  }

  const openEdit = (c) => {
    setEditId(c.id)
    setForm({ name: c.name || '', email: c.email || '', phone: c.phone || '', notes: c.notes || '' })
    setShowForm(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editId) {
      updateCustomer(editId, form)
    } else {
      addCustomer(form)
    }
    setShowForm(false)
  }

  const getCustomerTxns = (id) => transactions.filter(t => t.customerId === id)

  const viewCust = viewId ? customers.find(c => c.id === viewId) : null
  const custTxns = viewId ? getCustomerTxns(viewId) : []

  return (
    <div className="flex flex-col h-full bg-slate-900">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 shrink-0">
        <div>
          <h1 className="text-white font-bold text-xl">Customers</h1>
          <p className="text-slate-400 text-sm">{customers.length} customers</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        >
          <Plus size={16} />
          Add Customer
        </button>
      </div>

      <div className="flex items-center gap-3 px-6 py-3 border-b border-slate-800 shrink-0">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-slate-800 text-white pl-9 pr-3 py-2 rounded-lg text-sm border border-slate-700 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto px-6 py-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-500">
            <Users size={48} className="mb-3 opacity-30" />
            <p>{customers.length === 0 ? 'No customers yet. Add your first customer!' : 'No customers found'}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(c => (
              <div key={c.id} className="bg-slate-800 rounded-xl p-4 border border-slate-700 hover:border-slate-600 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                      {(c.name || 'C')[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{c.name}</p>
                      <p className="text-slate-400 text-xs">{c.email || 'No email'}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(c)} className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => setDeleteConfirm(c.id)} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-900/20 rounded-lg">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <div className="space-y-1 text-xs text-slate-400">
                  {c.phone && (
                    <div className="flex items-center gap-1.5">
                      <Phone size={11} />
                      {c.phone}
                    </div>
                  )}
                </div>
                <div className="flex gap-3 mt-3 pt-3 border-t border-slate-700">
                  <div className="flex-1 text-center">
                    <p className="text-green-400 font-bold">{fmt(c.totalSpent || 0)}</p>
                    <p className="text-slate-500 text-xs">Total Spent</p>
                  </div>
                  <div className="flex-1 text-center">
                    <p className="text-indigo-400 font-bold">{c.visits || 0}</p>
                    <p className="text-slate-500 text-xs">Visits</p>
                  </div>
                  <button
                    onClick={() => setViewId(c.id)}
                    className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white rounded-lg text-xs font-medium transition-colors"
                  >
                    History
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* add/edit form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl w-full max-w-md border border-slate-700">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <h3 className="text-white font-bold">{editId ? 'Edit Customer' : 'Add Customer'}</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-slate-400 text-xs mb-1">Full Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 text-sm"
                  placeholder="Customer name"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 text-sm"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 text-sm"
                  placeholder="(555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">Notes</label>
                <textarea
                  value={form.notes}
                  onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  rows={2}
                  className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 text-sm resize-none"
                  placeholder="Any notes about this customer..."
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-slate-700 text-white rounded-lg text-sm font-semibold">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold">{editId ? 'Save' : 'Add'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* customer history modal */}
      {viewCust && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl w-full max-w-md border border-slate-700">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <div>
                <h3 className="text-white font-bold">{viewCust.name}</h3>
                <p className="text-slate-400 text-xs">{viewCust.email}</p>
              </div>
              <button onClick={() => setViewId(null)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <div className="p-5 overflow-y-auto max-h-80">
              {custTxns.length === 0 ? (
                <p className="text-slate-500 text-sm text-center py-8">No purchase history</p>
              ) : (
                <div className="space-y-3">
                  {custTxns.map(t => (
                    <div key={t.id} className="bg-slate-800 rounded-lg p-3 flex justify-between items-center">
                      <div>
                        <p className="text-indigo-400 font-mono text-xs">{t.id}</p>
                        <p className="text-slate-400 text-xs">{new Date(t.date).toLocaleDateString()}</p>
                      </div>
                      <span className="text-green-400 font-semibold">{fmt(t.total)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl p-6 max-w-sm w-full border border-slate-700 text-center">
            <Trash2 size={36} className="text-red-400 mx-auto mb-3" />
            <h3 className="text-white font-bold mb-2">Delete Customer?</h3>
            <p className="text-slate-400 text-sm mb-5">This will not delete their transaction history.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 bg-slate-700 text-white rounded-lg font-semibold text-sm">Cancel</button>
              <button onClick={() => { deleteCustomer(deleteConfirm); setDeleteConfirm(null) }} className="flex-1 py-2.5 bg-red-600 text-white rounded-lg font-semibold text-sm">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
