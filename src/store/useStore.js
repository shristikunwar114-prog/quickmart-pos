import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { sampleProducts, sampleCategories, sampleTransactions, defaultSettings } from '../data/sampleData'

const useStore = create(
  persist(
    (set, get) => ({
      // ---- products ----
      products: sampleProducts,
      addProduct: (product) => set(state => ({
        products: [...state.products, { ...product, id: `p-${Date.now()}` }]
      })),
      updateProduct: (id, data) => set(state => ({
        products: state.products.map(p => p.id === id ? { ...p, ...data } : p)
      })),
      deleteProduct: (id) => set(state => ({
        products: state.products.filter(p => p.id !== id)
      })),

      // ---- categories ----
      categories: sampleCategories,
      addCategory: (cat) => set(state => ({
        categories: [...state.categories, { ...cat, id: `cat-${Date.now()}` }]
      })),
      updateCategory: (id, data) => set(state => ({
        categories: state.categories.map(c => c.id === id ? { ...c, ...data } : c)
      })),
      deleteCategory: (id) => set(state => ({
        categories: state.categories.filter(c => c.id !== id)
      })),

      // ---- cart ----
      cart: { items: [], customerId: null, discount: 0, note: '' },

      addToCart: (product) => set(state => {
        const existing = state.cart.items.find(i => i.productId === product.id)
        if (existing) {
          return {
            cart: {
              ...state.cart,
              items: state.cart.items.map(i =>
                i.productId === product.id ? { ...i, qty: i.qty + 1 } : i
              )
            }
          }
        }
        return {
          cart: {
            ...state.cart,
            items: [...state.cart.items, {
              productId: product.id,
              name: product.name,
              price: product.price,
              tax: product.tax || 0,
              qty: 1,
            }]
          }
        }
      }),

      removeFromCart: (productId) => set(state => ({
        cart: { ...state.cart, items: state.cart.items.filter(i => i.productId !== productId) }
      })),

      updateCartItemQty: (productId, qty) => set(state => {
        if (qty <= 0) {
          return { cart: { ...state.cart, items: state.cart.items.filter(i => i.productId !== productId) } }
        }
        return {
          cart: {
            ...state.cart,
            items: state.cart.items.map(i => i.productId === productId ? { ...i, qty } : i)
          }
        }
      }),

      setCartDiscount: (discount) => set(state => ({
        cart: { ...state.cart, discount: Math.max(0, discount) }
      })),

      setCartNote: (note) => set(state => ({
        cart: { ...state.cart, note }
      })),

      setCartCustomer: (customerId) => set(state => ({
        cart: { ...state.cart, customerId }
      })),

      clearCart: () => set({ cart: { items: [], customerId: null, discount: 0, note: '' } }),

      // ---- transactions ----
      transactions: sampleTransactions,

      addTransaction: (txnData) => {
        const txn = {
          ...txnData,
          id: `TXN-${Date.now()}`,
          date: new Date().toISOString(),
          status: 'completed',
        }
        set(state => ({
          transactions: [txn, ...state.transactions],
          // reduce stock
          products: state.products.map(p => {
            const item = txnData.items.find(i => i.productId === p.id)
            return item ? { ...p, stock: Math.max(0, p.stock - item.qty) } : p
          }),
        }))
        // update customer stats
        if (txnData.customerId) {
          const { customers } = get()
          const cust = customers.find(c => c.id === txnData.customerId)
          if (cust) {
            get().updateCustomer(txnData.customerId, {
              totalSpent: (cust.totalSpent || 0) + txnData.total,
              visits: (cust.visits || 0) + 1,
              lastVisit: new Date().toISOString(),
            })
          }
        }
        return txn
      },

      refundTransaction: (transactionId, refundItems, reason) => {
        const refund = {
          id: `REF-${Date.now()}`,
          transactionId,
          items: refundItems,
          total: +refundItems.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2),
          reason,
          date: new Date().toISOString(),
        }
        set(state => ({
          transactions: state.transactions.map(t =>
            t.id === transactionId ? { ...t, status: 'refunded', refund } : t
          ),
          // restore stock
          products: state.products.map(p => {
            const item = refundItems.find(i => i.productId === p.id)
            return item ? { ...p, stock: p.stock + item.qty } : p
          }),
        }))
        return refund
      },

      // ---- customers ----
      customers: [],
      addCustomer: (data) => set(state => ({
        customers: [...state.customers, {
          ...data,
          id: `cust-${Date.now()}`,
          totalSpent: 0,
          visits: 0,
          createdAt: new Date().toISOString(),
        }]
      })),
      updateCustomer: (id, data) => set(state => ({
        customers: state.customers.map(c => c.id === id ? { ...c, ...data } : c)
      })),
      deleteCustomer: (id) => set(state => ({
        customers: state.customers.filter(c => c.id !== id)
      })),

      // ---- tasks (project management) ----
      tasks: [
        { id: 't1', title: 'Restock beverages shelf', description: 'Need to reorder espresso beans and tea', status: 'todo', priority: 'high', dueDate: '2025-09-30', tag: 'Inventory', createdAt: '2025-09-20T09:00:00' },
        { id: 't2', title: 'Fix price tags on dairy section', description: 'Some labels are outdated after price update', status: 'inprogress', priority: 'medium', dueDate: '2025-09-29', tag: 'Store', createdAt: '2025-09-21T10:00:00' },
        { id: 't3', title: 'Train new cashier on POS', description: 'Schedule 2 hour walkthrough session', status: 'todo', priority: 'high', dueDate: '2025-10-01', tag: 'Staff', createdAt: '2025-09-22T11:00:00' },
        { id: 't4', title: 'Monthly inventory count', description: 'Count all items in storage room', status: 'done', priority: 'low', dueDate: '2025-09-28', tag: 'Inventory', createdAt: '2025-09-15T08:00:00' },
        { id: 't5', title: 'Order new receipt paper', description: 'Running low on thermal paper rolls', status: 'done', priority: 'medium', dueDate: '2025-09-25', tag: 'Supplies', createdAt: '2025-09-18T14:00:00' },
      ],
      addTask: (task) => set(state => ({
        tasks: [...state.tasks, { ...task, id: `t-${Date.now()}`, createdAt: new Date().toISOString() }]
      })),
      updateTask: (id, data) => set(state => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, ...data } : t)
      })),
      deleteTask: (id) => set(state => ({
        tasks: state.tasks.filter(t => t.id !== id)
      })),

      // ---- settings ----
      settings: defaultSettings,
      updateSettings: (data) => set(state => ({
        settings: { ...state.settings, ...data }
      })),
    }),
    { name: 'pos-storage' }
  )
)

export default useStore
