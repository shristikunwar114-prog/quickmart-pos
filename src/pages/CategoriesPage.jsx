import { useState } from 'react'
import { Plus, Pencil, Trash2, X, Tag } from 'lucide-react'
import useStore from '../store/useStore'

const COLORS = ['#ef4444','#f97316','#f59e0b','#22c55e','#10b981','#06b6d4','#3b82f6','#6366f1','#8b5cf6','#ec4899']

const emptyForm = { name: '', icon: '🏷️', color: '#6366f1' }

export default function CategoriesPage() {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const getProductCount = (catId) => products.filter(p => p.category === catId).length

  const openAdd = () => {
    setEditId(null)
    setForm(emptyForm)
    setShowForm(true)
  }

  const openEdit = (cat) => {
    setEditId(cat.id)
    setForm({ name: cat.name, icon: cat.icon, color: cat.color })
    setShowForm(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editId) {
      updateCategory(editId, form)
    } else {
      addCategory(form)
    }
    setShowForm(false)
  }

  const handleDelete = (id) => {
    deleteCategory(id)
    setDeleteConfirm(null)
  }

  return (
    <div className="flex flex-col h-full bg-slate-900">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 shrink-0">
        <div>
          <h1 className="text-white font-bold text-xl">Categories</h1>
          <p className="text-slate-400 text-sm">{categories.length} categories</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        >
          <Plus size={16} />
          Add Category
        </button>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {categories.map(cat => (
            <div
              key={cat.id}
              className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-slate-600 transition-all"
            >
              <div
                className="h-20 flex items-center justify-center text-4xl"
                style={{ backgroundColor: cat.color + '22', borderBottom: `3px solid ${cat.color}` }}
              >
                {cat.icon}
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold">{cat.name}</h3>
                <p className="text-slate-400 text-sm mt-0.5">{getProductCount(cat.id)} products</p>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => openEdit(cat)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white rounded-lg text-xs font-medium transition-colors"
                  >
                    <Pencil size={12} />
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(cat.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-red-900/20 hover:bg-red-900/40 text-red-400 rounded-lg text-xs font-medium transition-colors"
                  >
                    <Trash2 size={12} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl w-full max-w-sm border border-slate-700">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <h3 className="text-white font-bold">{editId ? 'Edit Category' : 'Add Category'}</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              {/* preview */}
              <div className="flex items-center justify-center">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl border-4"
                  style={{ backgroundColor: form.color + '22', borderColor: form.color }}
                >
                  {form.icon}
                </div>
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 text-sm"
                  placeholder="Category name"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">Icon (emoji)</label>
                <input
                  value={form.icon}
                  onChange={e => setForm(f => ({ ...f, icon: e.target.value }))}
                  className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 text-xl text-center"
                  placeholder="🏷️"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-2">Color</label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, color: c }))}
                      className={`w-8 h-8 rounded-full transition-all ${form.color === c ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110' : 'hover:scale-110'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-semibold">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold">
                  {editId ? 'Save' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl p-6 max-w-sm w-full border border-slate-700 text-center">
            <Tag size={36} className="text-red-400 mx-auto mb-3" />
            <h3 className="text-white font-bold mb-2">Delete Category?</h3>
            <p className="text-slate-400 text-sm mb-5">Products in this category will remain but lose their category assignment.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 bg-slate-700 text-white rounded-lg font-semibold text-sm">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 bg-red-600 text-white rounded-lg font-semibold text-sm">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
