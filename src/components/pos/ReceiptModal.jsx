import { X, Printer, Share2 } from 'lucide-react'
import useStore from '../../store/useStore'

const fmt = (n) => `$${(+n || 0).toFixed(2)}`

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  })
}

export default function ReceiptModal({ transaction, onClose }) {
  const { settings } = useStore()

  const handlePrint = () => {
    window.print()
  }

  const t = transaction

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 rounded-2xl w-full max-w-sm border border-slate-700 shadow-2xl">
        {/* modal header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <h2 className="text-white font-bold">Receipt</h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 bg-indigo-900/30 hover:bg-indigo-900/50 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Printer size={15} />
              Print
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* receipt content */}
        <div className="p-5 overflow-y-auto max-h-[80vh]">
          {/* printable receipt */}
          <div id="receipt-print" className="font-mono text-sm text-center">
            {/* store info */}
            <div className="text-center mb-4">
              <p className="text-white font-bold text-lg">{settings.storeName}</p>
              <p className="text-slate-400 text-xs mt-0.5">{settings.storeAddress}</p>
              <p className="text-slate-400 text-xs">{settings.storePhone}</p>
            </div>

            <div className="border-t border-dashed border-slate-700 my-3" />

            <div className="text-left text-xs text-slate-400 mb-3">
              <div className="flex justify-between">
                <span>Receipt #</span>
                <span className="text-white">{t.id}</span>
              </div>
              <div className="flex justify-between mt-1">
                <span>Date</span>
                <span className="text-white">{formatDate(t.date)}</span>
              </div>
              <div className="flex justify-between mt-1">
                <span>Payment</span>
                <span className="text-white capitalize">{t.payment?.method}</span>
              </div>
            </div>

            <div className="border-t border-dashed border-slate-700 my-3" />

            {/* items */}
            <div className="text-left text-xs space-y-2 mb-3">
              {t.items.map((item, i) => (
                <div key={i} className="flex justify-between">
                  <div>
                    <p className="text-white font-medium">{item.name}</p>
                    <p className="text-slate-500">{fmt(item.price)} x {item.qty}</p>
                  </div>
                  <span className="text-white font-semibold">{fmt(item.price * item.qty)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-dashed border-slate-700 my-3" />

            {/* totals */}
            <div className="text-xs text-left space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="text-white">{fmt(t.subtotal)}</span>
              </div>
              {t.tax > 0 && (
                <div className="flex justify-between text-slate-400">
                  <span>Tax ({(settings.taxRate * 100).toFixed(0)}%)</span>
                  <span className="text-white">{fmt(t.tax)}</span>
                </div>
              )}
              {t.discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Discount</span>
                  <span>-{fmt(t.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold pt-2 border-t border-slate-700 text-white">
                <span>Total</span>
                <span className="text-green-400">{fmt(t.total)}</span>
              </div>
              {t.payment?.method === 'cash' && (
                <>
                  <div className="flex justify-between text-slate-400">
                    <span>Cash Paid</span>
                    <span className="text-white">{fmt(t.payment.amount)}</span>
                  </div>
                  <div className="flex justify-between text-amber-400">
                    <span>Change</span>
                    <span>{fmt(t.payment.change)}</span>
                  </div>
                </>
              )}
            </div>

            {t.note && (
              <>
                <div className="border-t border-dashed border-slate-700 my-3" />
                <p className="text-xs text-slate-400 text-left">Note: {t.note}</p>
              </>
            )}

            <div className="border-t border-dashed border-slate-700 my-3" />

            <p className="text-slate-400 text-xs text-center">{settings.receiptFooter}</p>
            <p className="text-slate-600 text-[10px] mt-2 text-center">Powered by QuickMart POS</p>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors"
          >
            New Order
          </button>
        </div>
      </div>
    </div>
  )
}
