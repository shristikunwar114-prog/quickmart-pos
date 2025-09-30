# QuickMart POS

A full-featured Point of Sale system built with React.

## Features

- **POS Screen** — product grid with category filters, barcode search, and cart management
- **Payment Processing** — cash (with change calculation), card, and mobile pay
- **Receipts** — printable thermal-style receipts for every transaction
- **Product Management** — add, edit, delete products with stock tracking and low stock alerts
- **Category Management** — organize products into color-coded categories with emoji icons
- **Transaction History** — view all sales, filter by status and payment method
- **Refunds** — process full or partial refunds, restores stock automatically
- **Reports & Analytics** — daily sales chart, top products, revenue by category, date range filter
- **Customer Management** — customer profiles with purchase history and spending stats
- **Project Management** — Kanban board for store tasks with priority levels and due dates
- **Settings** — store info, tax rate, receipt footer, low stock threshold

## Tech Stack

- React 18
- Zustand (state management + localStorage persistence)
- React Router v6
- Tailwind CSS
- Recharts (analytics charts)
- Lucide React (icons)
- Vite

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Notes

- Works best in full-screen mode on a touchscreen or standard monitor
- Use the Settings page to configure store name, tax rate, and receipt details
- Sample products and transactions are loaded on first run
