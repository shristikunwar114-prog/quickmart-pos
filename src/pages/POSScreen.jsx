import { useState, useEffect } from 'react'
import { Search, X, ChevronDown, Trash2, Plus, Minus, User, FileText, Tag } from 'lucide-react'
import useStore from '../store/useStore'
import PaymentModal from '../components/pos/PaymentModal'
import ReceiptModal from '../components/pos/ReceiptModal'

// format currency
const fmt = (n) => `$${(+n || 0).toFixed(2)}`

export default function POSScreen() {
  const { products, categories, cart, addToCart, removeFromCart,
    updateCartItemQty, setCartDiscount, setCartNote, clearCart,
    settings, customers } = useStore()

  const [selectedCat, setSelectedCat] = useState('all')
  const [search, setSearch] = useState('')
  const [showPayment, setShowPayment] = useState(false)
  const [lastTxn, setLastTxn] = useState(null)
  const [showReceipt, setShowReceipt] = useState(false)
  const [time, setTime] = useState(new Date())
  const [discountInput, setDiscountInput] = useState('')
  const [noteInput, setNoteInput] = useState('')

  // clock
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  // filter products
  const filtered = products.filter(p => {
    const matchCat = selectedCat === 'all' || p.category === selectedCat
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.barcode?.includes(search)
    return matchCat && matchSearch
  })

  // cart calculations
  const subtotal = cart.items.reduce((s, i) => s + i.price * i.qty, 0)
  const taxAmt = cart.items.reduce((s, i) => s + i.price * i.qty * i.tax, 0)
  const discountAmt = Math.min(cart.discount || 0, subtotal)
  const total = subtotal + taxAmt - discountAmt

  const catColor = (catId) => {
    const cat = categories.find(c => c.id === catId)
    return cat?.color || '#6366f1'
  }

  const handlePaymentDone = (txn) => {
    setLastTxn(txn)
    setShowPayment(false)
    setShowReceipt(true)
    setDiscountInput('')
    setNoteInput('')
  }

  const handleCloseReceipt = () => {
    setShowReceipt(false)
    setLastTxn(null)
  }

  const handleDiscount = (val) => {
    setDiscountInput(val)
    const n = parseFloat(val)
    setCartDiscount(isNaN(n) ? 0 : n)
  }

  const handleNote = (val) => {
    setNoteInput(val)
    setCartNote(val)
  }

  return (
    <div className="flex h-full overflow-hidden bg-slate-900">
      {/* LEFT: products */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* top bar */}
        <div className="flex items-center gap-3 px-4 py-3 bg-slate-950 border-b border-slate-800">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search products or scan barcode..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-800 text-white pl-9 pr-4 py-2.5 rounded-lg text-sm border border-slate-700 focus:outline-none focus:border-indigo-500 placeholder-slate-500"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                <X size={14} />
              </button>
            )}
          </div>
          <div className="text-right text-xs text-slate-400 shrink-0">
            <div className="text-white font-semibold text-sm">{time.toLocaleTimeString()}</div>
            <div>{time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
          </div>
        </div>

        {/* category tabs */}
        <div className="flex gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800 overflow-x-auto no-scrollbar shrink-0">
          <button
            onClick={() => setSelectedCat('all')}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all
              ${selectedCat === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all
                ${selectedCat === cat.id ? 'text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
              style={selectedCat === cat.id ? { backgroundColor: cat.color } : {}}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* product grid */}
        <div className="flex-1 overflow-y-auto p-4">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500">
              <Package size={48} className="mb-3 opacity-30" />
              <p className="text-lg">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 xl:grid-cols-4 gap-3">
              {filtered.map(product => (
                <button
                  key={product.id}
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                  className={`group relative flex flex-col rounded-xl overflow-hidden border transition-all text-left
                    ${product.stock === 0
                      ? 'border-slate-700 opacity-50 cursor-not-allowed'
                      : 'border-slate-700 hover:border-indigo-500 hover:scale-[1.02] active:scale-95 cursor-pointer'}`}
                >
                  {/* top color section */}
                  <div
                    className="flex items-center justify-center py-5"
                    style={{ backgroundColor: catColor(product.category) + '22', borderBottom: `2px solid ${catColor(product.category)}33` }}
                  >
                    <span className="text-4xl select-none">{product.icon}</span>
                  </div>
                  {/* info */}
                  <div className="bg-slate-800 p-2.5 flex-1 flex flex-col">
                    <p className="text-white text-sm font-medium leading-tight line-clamp-2">{product.name}</p>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-green-400 font-bold text-base">{fmt(product.price)}</span>
                      {product.stock <= 10 && product.stock > 0 && (
                        <span className="text-[10px] text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded">
                          {product.stock} left
                        </span>
                      )}
                    </div>
                  </div>
                  {/* out of stock overlay */}
                  {product.stock === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/70">
                      <span className="text-xs text-red-400 font-semibold bg-red-900/50 px-2 py-1 rounded">Out of Stock</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: cart */}
      <div className="w-80 xl:w-96 bg-slate-950 border-l border-slate-800 flex flex-col h-full">
        {/* cart header */}
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between shrink-0">
          <h2 className="text-white font-semibold">Current Order</h2>
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-sm">{cart.items.length} items</span>
            {cart.items.length > 0 && (
              <button onClick={clearCart} className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-red-900/20" title="Clear order">
                <Trash2 size={15} />
              </button>
            )}
          </div>
        </div>

        {/* cart items */}
        <div className="flex-1 overflow-y-auto px-3 py-2">
          {cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-600 gap-3">
              <ShoppingCartIcon />
              <p className="text-sm">Add items to start an order</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {cart.items.map(item => (
                <div key={item.productId} className="bg-slate-800 rounded-lg p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium leading-tight truncate">{item.name}</p>
                      <p className="text-slate-400 text-xs mt-0.5">{fmt(item.price)} each</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-slate-600 hover:text-red-400 transition-colors shrink-0 mt-0.5"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="flex items-center gap-0 bg-slate-700 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateCartItemQty(item.productId, item.qty - 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-300 hover:bg-slate-600 hover:text-white transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-white font-semibold text-sm">{item.qty}</span>
                      <button
                        onClick={() => updateCartItemQty(item.productId, item.qty + 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-300 hover:bg-slate-600 hover:text-white transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="text-green-400 font-bold text-sm">{fmt(item.price * item.qty)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* note input */}
        {cart.items.length > 0 && (
          <div className="px-3 pb-2 shrink-0">
            <div className="flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-2">
              <FileText size={13} className="text-slate-500 shrink-0" />
              <input
                type="text"
                placeholder="Add order note..."
                value={noteInput}
                onChange={e => handleNote(e.target.value)}
                className="bg-transparent text-slate-300 text-xs flex-1 outline-none placeholder-slate-600"
              />
            </div>
          </div>
        )}

        {/* totals */}
        <div className="border-t border-slate-800 px-4 py-3 shrink-0">
          <div className="space-y-1.5 mb-3">
            <div className="flex justify-between text-sm text-slate-400">
              <span>Subtotal</span>
              <span className="text-white">{fmt(subtotal)}</span>
            </div>
            {taxAmt > 0 && (
              <div className="flex justify-between text-sm text-slate-400">
                <span>Tax</span>
                <span className="text-white">{fmt(taxAmt)}</span>
              </div>
            )}
            {/* discount */}
            <div className="flex items-center justify-between text-sm text-slate-400">
              <div className="flex items-center gap-1.5">
                <Tag size={12} />
                <span>Discount</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-500">$</span>
                <input
                  type="number"
                  min="0"
                  value={discountInput}
                  onChange={e => handleDiscount(e.target.value)}
                  placeholder="0.00"
                  className="w-16 bg-slate-800 text-white text-right text-sm px-1.5 py-0.5 rounded border border-slate-700 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
            {discountAmt > 0 && (
              <div className="flex justify-between text-sm text-green-400">
                <span>Discount applied</span>
                <span>-{fmt(discountAmt)}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center mb-4 pt-2 border-t border-slate-700">
            <span className="text-white font-bold text-lg">Total</span>
            <span className="text-green-400 font-bold text-2xl">{fmt(total)}</span>
          </div>

          <button
            disabled={cart.items.length === 0}
            onClick={() => setShowPayment(true)}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all
              ${cart.items.length === 0
                ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-500 text-white active:scale-98 shadow-lg shadow-green-900/30'}`}
          >
            Charge {cart.items.length > 0 ? fmt(total) : ''}
          </button>
        </div>
      </div>

      {showPayment && (
        <PaymentModal
          total={total}
          subtotal={subtotal}
          taxAmt={taxAmt}
          discountAmt={discountAmt}
          onClose={() => setShowPayment(false)}
          onComplete={handlePaymentDone}
        />
      )}

      {showReceipt && lastTxn && (
        <ReceiptModal
          transaction={lastTxn}
          onClose={handleCloseReceipt}
        />
      )}
    </div>
  )
}

// small cart icon for empty state
function ShoppingCartIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  )
}
