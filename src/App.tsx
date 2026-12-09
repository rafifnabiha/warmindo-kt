
import { useState } from 'react'
import type { InventoryItem, Page, Transaction } from './types'

import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Inventory from './pages/Inventory'
import Reports from './pages/Reports'

const demoUserId = 'demo-user'

function getToday() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getDate(daysAgo: number) {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const initialTransactions: Transaction[] = [
  {
    id: '1',
    user_id: demoUserId,
    type: 'income',
    category: 'Penjualan makanan',
    description: 'Penjualan mie goreng',
    amount: 350000,
    transaction_date: getToday()
  },
  {
    id: '2',
    user_id: demoUserId,
    type: 'income',
    category: 'Penjualan minuman',
    description: 'Penjualan es teh dan kopi',
    amount: 150000,
    transaction_date: getToday()
  },
  {
    id: '3',
    user_id: demoUserId,
    type: 'expense',
    category: 'Belanja bahan baku',
    description: 'Pembelian mie dan telur',
    amount: 175000,
    transaction_date: getToday()
  },
  {
    id: '4',
    user_id: demoUserId,
    type: 'expense',
    category: 'Operasional',
    description: 'Biaya operasional harian',
    amount: 50000,
    transaction_date: getDate(1)
  },
  {
    id: '5',
    user_id: demoUserId,
    type: 'income',
    category: 'Penjualan makanan',
    description: 'Penjualan nasi dan mie',
    amount: 275000,
    transaction_date: getDate(2)
  },
  {
    id: '6',
    user_id: demoUserId,
    type: 'expense',
    category: 'Gas',
    description: 'Pembelian gas LPG',
    amount: 22000,
    transaction_date: getDate(3)
  },
  {
    id: '7',
    user_id: demoUserId,
    type: 'income',
    category: 'Penjualan minuman',
    description: 'Penjualan minuman',
    amount: 125000,
    transaction_date: getDate(4)
  }
]

const initialInventory: InventoryItem[] = [
  {
    id: '1',
    user_id: demoUserId,
    name: 'Mi instan',
    category: 'Bahan baku',
    quantity: 50,
    unit: 'bungkus',
    cost_price: 3000,
    min_stock: 10
  },
  {
    id: '2',
    user_id: demoUserId,
    name: 'Telur',
    category: 'Bahan baku',
    quantity: 30,
    unit: 'butir',
    cost_price: 2000,
    min_stock: 10
  },
  {
    id: '3',
    user_id: demoUserId,
    name: 'Gula pasir',
    category: 'Bahan baku',
    quantity: 5,
    unit: 'kg',
    cost_price: 16000,
    min_stock: 3
  },
  {
    id: '4',
    user_id: demoUserId,
    name: 'Kopi sachet',
    category: 'Minuman',
    quantity: 8,
    unit: 'pcs',
    cost_price: 1500,
    min_stock: 10
  },
  {
    id: '5',
    user_id: demoUserId,
    name: 'Air mineral',
    category: 'Minuman',
    quantity: 24,
    unit: 'botol',
    cost_price: 2500,
    min_stock: 6
  }
]

export default function App() {
  const [page, setPage] = useState<Page>('dashboard')
  const [transactions] = useState<Transaction[]>(initialTransactions)
  const [items] = useState<InventoryItem[]>(initialInventory)

  async function refresh() {
    // Data demo dikelola secara lokal.
  }

  return (
    <Layout
      page={page}
      setPage={setPage}
      email="demo@warmindo.local"
      onLogout={() => setPage('dashboard')}
    >
      {page === 'dashboard' && (
        <Dashboard
          transactions={transactions}
          setPage={setPage}
        />
      )}

      {page === 'transactions' && (
        <Transactions
          transactions={transactions}
          userId={demoUserId}
          refresh={refresh}
        />
      )}

      {page === 'inventory' && (
        <Inventory
          items={items}
          userId={demoUserId}
          refresh={refresh}
        />
      )}

      {page === 'reports' && (
        <Reports transactions={transactions} />
      )}
    </Layout>
  )
}
