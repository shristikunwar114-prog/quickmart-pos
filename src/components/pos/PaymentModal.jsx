import { useState } from 'react'
import { X, CreditCard, Banknote, Smartphone, CheckCircle } from 'lucide-react'
import useStore from '../../store/useStore'

const fmt = (n) => `$${(+n || 0).toFixed(2)}`

const NUMPAD = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', '⌫']

export default function PaymentModal({ total, subtotal, taxAmt, discountAmt, onClose, onComplete }) {
  const { cart, addTransaction, clearCart, settings } = useStore()
  const [method, setMethod] = useState('cash')
  const [cashInput, setCashInput] = useState('')
  const [processing, setProcessing] = useState(false)
  const [done, setDone] = useState(false)

  const cashAmount = parseFloat(cashInput) || 0
  const change = Math.max(0, cashAmount - total)
  const cashSufficient = cashAmount >= total

  const handleNumpad = (val) => {
    if (val === '⌫') {
      setCashInput(prev => prev.slice(0, -1))
    } else {
      const raw = (cashInput + val).replace(/^0+(?=\d)/, '')
      // max 7 digits before decimal
      if (raw.length > 7) return
      setCashInput(raw)
    }
  }

  const handleQuickCash = (amount) => {
    setCashInput(String(amount))
  }

  const handleCharge = async () => {
    if (method === 'cash' && !cashSufficient) return
    setProcessing(true)
    await new Promise(r => setTimeout(r, 600))

    const txn = addTransaction({
      items: cart.items,
      subtotal: +subtotal.toFixed(2),
      tax: +taxAmt.toFixed(2),
      discount: +discountAmt.toFixed(2),
      total: +total.toFixed(2),
      payment: {
        method,
        amount: method === 'cash' ? cashAmount : +total.toFixed(2),
        change: method === 'cash' ? +change.toFixed(2) : 0,
      },
      customerId: cart.customerId,
      note: cart.note,
    })

    clearCart()
    setProcessing(false)
    setDone(true)
    setTimeout(() => onComplete(txn), 800)
  }

  // quick cash suggestions
  const quickAmounts = [
    Math.ceil(total),
    Math.ceil(total / 5) * 5,
    Math.ceil(total / 10) * 10,
    Math.ceil(total / 20) * 20,
  ].filter((v, i, a) => a.indexOf(v) === i && v >= total).slice(0, 4)

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 rounded-2xl w-full max-w-md border border-slate-700 shadow-2xl overflow-hidden">
        {/* header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <h2 className="text-white font-bold text-lg">Payment</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800">
            <X size={20} />
          </button>
        </div>

        {done ? (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <CheckCircle size={56} className="text-green-400" />
            <p className="text-white font-bold text-xl">Payment Successful!</p>
            <p className="text-slate-400 text-sm">Opening receipt...</p>
          </div>
        ) : (
          <>
            {/* amount */}
            <div className="text-center py-4 border-b border-slate-800 bg-slate-950">
              <p className="text-slate-400 text-sm mb-1">Amount Due</p>
              <p className="text-white font-bold text-4xl">{fmt(total)}</p>
              {discountAmt > 0 && (
                <p className="text-green-400 text-sm mt-1">Discount: -{fmt(discountAmt)}</p>
              )}
            </div>

            {/* payment method tabs */}
            <div className="flex gap-2 p-4 border-b border-slate-800">
              {[
                { id: 'cash', label: 'Cash', icon: Banknote },
                { id: 'card', label: 'Card', icon: CreditCard },
                { id: 'mobile', label: 'Mobile Pay', icon: Smartphone },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setMethod(id)}
                  className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl text-xs font-semibold transition-all
                    ${method === id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'}`}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </div>

            {method === 'cash' ? (
              <div className="p-4">
                {/* cash received display */}
                <div className="bg-slate-950 rounded-xl p-3 mb-3 text-right border border-slate-700">
                  <p className="text-slate-500 text-xs mb-1">Cash Received</p>
                  <p className="text-white text-3xl font-bold tracking-wide">
                    {cashInput ? fmt(cashAmount) : '$0.00'}
                  </p>
                  {cashSufficient && (
                    <p className="text-green-400 text-sm mt-1">Change: {fmt(change)}</p>
                  )}
                  {cashInput && !cashSufficient && (
                    <p className="text-red-400 text-sm mt-1">Short by: {fmt(total - cashAmount)}</p>
                  )}
                </div>

                {/* quick amounts */}
                <div className="flex gap-2 mb-3">
                  {quickAmounts.map(amt => (
                    <button
                      key={amt}
                      onClick={() => handleQuickCash(amt)}
                      className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold rounded-lg transition-colors"
                    >
                      ${amt}
                    </button>
                  ))}
                </div>

                {/* numpad */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {NUMPAD.map(key => (
                    <button
                      key={key}
                      onClick={() => handleNumpad(key)}
                      className={`py-3.5 rounded-xl text-lg font-bold transition-all active:scale-95
                        ${key === '⌫'
                          ? 'bg-slate-700 text-red-400 hover:bg-slate-600'
                          : 'bg-slate-800 text-white hover:bg-slate-700'}`}
                    >
                      {key}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleCharge}
                  disabled={!cashSufficient || processing}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all
                    ${cashSufficient
                      ? 'bg-green-600 hover:bg-green-500 text-white active:scale-98'
                      : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
                >
                  {processing ? 'Processing...' : `Collect ${fmt(cashAmount)} Cash`}
                </button>
              </div>
            ) : (
              <div className="p-6 flex flex-col items-center gap-4">
                <div className="w-32 h-32 bg-slate-800 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-600">
                  {method === 'card' ? <CreditCard size={48} className="text-indigo-400" /> : <Smartphone size={48} className="text-indigo-400" />}
                </div>
                <div className="text-center">
                  <p className="text-white font-semibold">
                    {method === 'card' ? 'Swipe, Insert or Tap Card' : 'Scan QR Code or Tap to Pay'}
                  </p>
                  <p className="text-slate-400 text-sm mt-1">Amount: {fmt(total)}</p>
                </div>
                <button
                  onClick={handleCharge}
                  disabled={processing}
                  className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-bold text-lg rounded-xl transition-all active:scale-98"
                >
                  {processing ? 'Processing...' : 'Confirm Payment'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
