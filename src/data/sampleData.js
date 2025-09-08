export const sampleCategories = [
  { id: 'cat1', name: 'Beverages', icon: '☕', color: '#f59e0b' },
  { id: 'cat2', name: 'Snacks', icon: '🍿', color: '#ef4444' },
  { id: 'cat3', name: 'Dairy', icon: '🧀', color: '#3b82f6' },
  { id: 'cat4', name: 'Produce', icon: '🥬', color: '#22c55e' },
  { id: 'cat5', name: 'Electronics', icon: '📱', color: '#8b5cf6' },
  { id: 'cat6', name: 'Bakery', icon: '🍞', color: '#f97316' },
]

export const sampleProducts = [
  // Beverages
  { id: 'p1', name: 'Espresso', price: 2.50, category: 'cat1', icon: '☕', stock: 100, barcode: '001', tax: 0 },
  { id: 'p2', name: 'Cappuccino', price: 4.00, category: 'cat1', icon: '🥛', stock: 100, barcode: '002', tax: 0 },
  { id: 'p3', name: 'Green Tea', price: 3.00, category: 'cat1', icon: '🍵', stock: 50, barcode: '003', tax: 0 },
  { id: 'p4', name: 'Orange Juice', price: 3.50, category: 'cat1', icon: '🍊', stock: 30, barcode: '004', tax: 0 },
  { id: 'p5', name: 'Water Bottle', price: 1.50, category: 'cat1', icon: '💧', stock: 200, barcode: '005', tax: 0 },
  { id: 'p6', name: 'Soda Can', price: 2.00, category: 'cat1', icon: '🥤', stock: 80, barcode: '006', tax: 0 },
  { id: 'p7', name: 'Smoothie', price: 5.00, category: 'cat1', icon: '🧃', stock: 25, barcode: '007', tax: 0 },
  { id: 'p8', name: 'Iced Coffee', price: 4.50, category: 'cat1', icon: '🧋', stock: 40, barcode: '008', tax: 0 },

  // Snacks
  { id: 'p9', name: 'Chips', price: 1.99, category: 'cat2', icon: '🍟', stock: 60, barcode: '009', tax: 0 },
  { id: 'p10', name: 'Popcorn', price: 2.99, category: 'cat2', icon: '🍿', stock: 40, barcode: '010', tax: 0 },
  { id: 'p11', name: 'Chocolate Bar', price: 1.50, category: 'cat2', icon: '🍫', stock: 90, barcode: '011', tax: 0 },
  { id: 'p12', name: 'Granola Bar', price: 1.75, category: 'cat2', icon: '🌾', stock: 45, barcode: '012', tax: 0 },
  { id: 'p13', name: 'Candy Pack', price: 2.25, category: 'cat2', icon: '🍬', stock: 55, barcode: '013', tax: 0 },
  { id: 'p14', name: 'Nuts Mix', price: 3.99, category: 'cat2', icon: '🥜', stock: 30, barcode: '014', tax: 0 },

  // Dairy
  { id: 'p15', name: 'Milk 1L', price: 2.99, category: 'cat3', icon: '🥛', stock: 30, barcode: '015', tax: 0 },
  { id: 'p16', name: 'Cheddar Cheese', price: 4.49, category: 'cat3', icon: '🧀', stock: 25, barcode: '016', tax: 0 },
  { id: 'p17', name: 'Butter 250g', price: 3.99, category: 'cat3', icon: '🧈', stock: 20, barcode: '017', tax: 0 },
  { id: 'p18', name: 'Greek Yogurt', price: 2.49, category: 'cat3', icon: '🫙', stock: 35, barcode: '018', tax: 0 },
  { id: 'p19', name: 'Cream Cheese', price: 3.29, category: 'cat3', icon: '🧁', stock: 18, barcode: '019', tax: 0 },

  // Produce
  { id: 'p20', name: 'Red Apple', price: 0.99, category: 'cat4', icon: '🍎', stock: 100, barcode: '020', tax: 0 },
  { id: 'p21', name: 'Banana', price: 0.49, category: 'cat4', icon: '🍌', stock: 150, barcode: '021', tax: 0 },
  { id: 'p22', name: 'Tomato', price: 0.79, category: 'cat4', icon: '🍅', stock: 80, barcode: '022', tax: 0 },
  { id: 'p23', name: 'Lettuce', price: 1.99, category: 'cat4', icon: '🥬', stock: 40, barcode: '023', tax: 0 },
  { id: 'p24', name: 'Avocado', price: 1.49, category: 'cat4', icon: '🥑', stock: 35, barcode: '024', tax: 0 },
  { id: 'p25', name: 'Strawberries', price: 3.99, category: 'cat4', icon: '🍓', stock: 20, barcode: '025', tax: 0 },

  // Electronics
  { id: 'p26', name: 'USB-C Cable', price: 9.99, category: 'cat5', icon: '🔌', stock: 30, barcode: '026', tax: 0.08 },
  { id: 'p27', name: 'Phone Case', price: 14.99, category: 'cat5', icon: '📱', stock: 20, barcode: '027', tax: 0.08 },
  { id: 'p28', name: 'Earbuds', price: 29.99, category: 'cat5', icon: '🎧', stock: 15, barcode: '028', tax: 0.08 },
  { id: 'p29', name: 'Power Bank', price: 39.99, category: 'cat5', icon: '🔋', stock: 10, barcode: '029', tax: 0.08 },
  { id: 'p30', name: 'Screen Protector', price: 7.99, category: 'cat5', icon: '📲', stock: 25, barcode: '030', tax: 0.08 },

  // Bakery
  { id: 'p31', name: 'Croissant', price: 2.50, category: 'cat6', icon: '🥐', stock: 20, barcode: '031', tax: 0 },
  { id: 'p32', name: 'Blueberry Muffin', price: 2.25, category: 'cat6', icon: '🧁', stock: 15, barcode: '032', tax: 0 },
  { id: 'p33', name: 'Bagel', price: 1.75, category: 'cat6', icon: '🥯', stock: 25, barcode: '033', tax: 0 },
  { id: 'p34', name: 'Sourdough Loaf', price: 5.99, category: 'cat6', icon: '🍞', stock: 10, barcode: '034', tax: 0 },
  { id: 'p35', name: 'Cinnamon Roll', price: 3.00, category: 'cat6', icon: '🌀', stock: 12, barcode: '035', tax: 0 },
]

export const defaultSettings = {
  storeName: 'QuickMart POS',
  storeAddress: '123 Main Street, Downtown',
  storePhone: '(555) 123-4567',
  currency: '$',
  taxRate: 0.08,
  receiptFooter: 'Thank you for shopping with us! Have a great day!',
  lowStockThreshold: 10,
}

// generate realistic sample transactions for demo data
function makeSampleTransactions() {
  const products = sampleProducts
  const now = new Date('2025-09-28T12:00:00')
  const txns = []

  const dates = [
    '2025-09-03', '2025-09-03', '2025-09-04',
    '2025-09-08', '2025-09-08', '2025-09-09',
    '2025-09-14', '2025-09-14', '2025-09-15',
    '2025-09-21', '2025-09-21', '2025-09-22',
    '2025-09-25', '2025-09-26', '2025-09-27',
    '2025-09-28', '2025-09-28', '2025-09-28',
  ]

  const times = ['09:15', '11:30', '13:45', '14:20', '15:00', '16:30', '17:45', '10:10', '12:00', '13:00']

  dates.forEach((date, i) => {
    const time = times[i % times.length]
    const itemCount = (i % 3) + 1
    const items = []

    for (let j = 0; j < itemCount; j++) {
      const p = products[(i * 3 + j) % products.length]
      const qty = (j % 2) + 1
      items.push({
        productId: p.id,
        name: p.name,
        price: p.price,
        qty,
        tax: p.tax || 0,
      })
    }

    const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0)
    const taxAmt = items.reduce((s, it) => s + it.price * it.qty * it.tax, 0)
    const total = subtotal + taxAmt
    const method = i % 3 === 0 ? 'card' : 'cash'
    const paid = method === 'cash' ? Math.ceil(total) : total

    txns.push({
      id: `TXN-${1000 + i}`,
      items,
      subtotal: +subtotal.toFixed(2),
      tax: +taxAmt.toFixed(2),
      discount: 0,
      total: +total.toFixed(2),
      payment: { method, amount: +paid.toFixed(2), change: +(paid - total).toFixed(2) },
      date: `${date}T${time}:00`,
      status: i === 5 ? 'refunded' : 'completed',
      note: '',
      customerId: null,
    })
  })

  return txns
}

export const sampleTransactions = makeSampleTransactions()
