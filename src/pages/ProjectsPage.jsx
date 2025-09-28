import { useState } from 'react'
import { Plus, Pencil, Trash2, X, Calendar, Flag, Kanban } from 'lucide-react'
import useStore from '../store/useStore'

const STATUSES = [
  { id: 'todo', label: 'To Do', color: 'bg-slate-700', text: 'text-slate-300', dot: 'bg-slate-400' },
  { id: 'inprogress', label: 'In Progress', color: 'bg-blue-900/30', text: 'text-blue-300', dot: 'bg-blue-400' },
  { id: 'done', label: 'Done', color: 'bg-green-900/30', text: 'text-green-300', dot: 'bg-green-400' },
]

const PRIORITIES = [
  { id: 'low', label: 'Low', color: 'text-slate-400 bg-slate-700' },
  { id: 'medium', label: 'Medium', color: 'text-amber-400 bg-amber-900/30' },
  { id: 'high', label: 'High', color: 'text-red-400 bg-red-900/30' },
  { id: 'urgent', label: 'Urgent', color: 'text-red-300 bg-red-700/40' },
]

const TAGS = ['Inventory', 'Staff', 'Store', 'Supplies', 'Finance', 'Marketing', 'Other']

const emptyForm = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '', tag: 'Other' }

export default function ProjectsPage() {
  const { tasks, addTask, updateTask, deleteTask } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const openAdd = (status = 'todo') => {
    setEditId(null)
    setForm({ ...emptyForm, status })
    setShowForm(true)
  }

  const openEdit = (task) => {
    setEditId(task.id)
    setForm({ title: task.title, description: task.description || '', status: task.status, priority: task.priority, dueDate: task.dueDate || '', tag: task.tag || 'Other' })
    setShowForm(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editId) {
      updateTask(editId, form)
    } else {
      addTask(form)
    }
    setShowForm(false)
  }

  const moveTask = (id, newStatus) => {
    updateTask(id, { status: newStatus })
  }

  const getPriority = (id) => PRIORITIES.find(p => p.id === id) || PRIORITIES[1]

  const isOverdue = (task) => {
    if (!task.dueDate || task.status === 'done') return false
    return new Date(task.dueDate) < new Date()
  }

  return (
    <div className="flex flex-col h-full bg-slate-900">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 shrink-0">
        <div>
          <h1 className="text-white font-bold text-xl">Project Management</h1>
          <p className="text-slate-400 text-sm">{tasks.length} tasks</p>
        </div>
        <button
          onClick={() => openAdd()}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        >
          <Plus size={16} />
          Add Task
        </button>
      </div>

      {/* kanban board */}
      <div className="flex-1 overflow-hidden p-4">
        <div className="flex gap-4 h-full overflow-x-auto pb-4">
          {STATUSES.map(col => {
            const colTasks = tasks.filter(t => t.status === col.id)
            return (
              <div key={col.id} className="flex flex-col w-72 shrink-0 bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
                {/* column header */}
                <div className={`flex items-center justify-between px-4 py-3 border-b border-slate-700 ${col.color}`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${col.dot}`} />
                    <span className={`font-semibold text-sm ${col.text}`}>{col.label}</span>
                    <span className="text-xs text-slate-500 bg-slate-700 px-1.5 py-0.5 rounded-full">{colTasks.length}</span>
                  </div>
                  <button
                    onClick={() => openAdd(col.id)}
                    className="text-slate-500 hover:text-white transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* tasks */}
                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                  {colTasks.map(task => {
                    const pri = getPriority(task.priority)
                    const overdue = isOverdue(task)
                    return (
                      <div key={task.id} className="bg-slate-800 rounded-xl p-3 border border-slate-700 hover:border-slate-500 transition-all cursor-pointer group">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="text-white text-sm font-medium leading-snug flex-1">{task.title}</h4>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                            <button onClick={() => openEdit(task)} className="p-1 text-slate-400 hover:text-white hover:bg-slate-700 rounded">
                              <Pencil size={11} />
                            </button>
                            <button onClick={() => setDeleteConfirm(task.id)} className="p-1 text-slate-400 hover:text-red-400 hover:bg-red-900/20 rounded">
                              <Trash2 size={11} />
                            </button>
                          </div>
                        </div>
                        {task.description && (
                          <p className="text-slate-500 text-xs mb-2 line-clamp-2">{task.description}</p>
                        )}
                        <div className="flex items-center justify-between flex-wrap gap-1">
                          <div className="flex items-center gap-1.5">
                            <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${pri.color}`}>
                              {pri.label}
                            </span>
                            {task.tag && (
                              <span className="text-xs text-slate-500 bg-slate-700 px-1.5 py-0.5 rounded">{task.tag}</span>
                            )}
                          </div>
                          {task.dueDate && (
                            <div className={`flex items-center gap-1 text-xs ${overdue ? 'text-red-400' : 'text-slate-500'}`}>
                              <Calendar size={10} />
                              {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </div>
                          )}
                        </div>
                        {/* move buttons */}
                        <div className="flex gap-1 mt-2 pt-2 border-t border-slate-700">
                          {STATUSES.filter(s => s.id !== col.id).map(s => (
                            <button
                              key={s.id}
                              onClick={() => moveTask(task.id, s.id)}
                              className={`flex-1 text-xs py-1 rounded-lg transition-colors ${s.color} ${s.text} hover:opacity-80`}
                            >
                              → {s.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                  {colTasks.length === 0 && (
                    <div className="text-center py-8 text-slate-600 text-sm">
                      <Kanban size={24} className="mx-auto mb-2 opacity-30" />
                      <p>No tasks</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* add/edit modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl w-full max-w-md border border-slate-700">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <h3 className="text-white font-bold">{editId ? 'Edit Task' : 'New Task'}</h3>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-slate-400 text-xs mb-1">Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 text-sm"
                  placeholder="Task title"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  rows={2}
                  className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 text-sm resize-none"
                  placeholder="Details..."
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                    className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none text-sm"
                  >
                    {STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Priority</label>
                  <select
                    value={form.priority}
                    onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}
                    className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none text-sm"
                  >
                    {PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Due Date</label>
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))}
                    className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs mb-1">Tag</label>
                  <select
                    value={form.tag}
                    onChange={e => setForm(f => ({ ...f, tag: e.target.value }))}
                    className="w-full bg-slate-800 text-white px-3 py-2 rounded-lg border border-slate-700 focus:outline-none text-sm"
                  >
                    {TAGS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-slate-700 text-white rounded-lg text-sm font-semibold">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold">{editId ? 'Save' : 'Create Task'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl p-6 max-w-sm w-full border border-slate-700 text-center">
            <Trash2 size={36} className="text-red-400 mx-auto mb-3" />
            <h3 className="text-white font-bold mb-2">Delete Task?</h3>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 bg-slate-700 text-white rounded-lg font-semibold text-sm">Cancel</button>
              <button onClick={() => { deleteTask(deleteConfirm); setDeleteConfirm(null) }} className="flex-1 py-2.5 bg-red-600 text-white rounded-lg font-semibold text-sm">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
