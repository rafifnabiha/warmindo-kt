export type TransactionType = 'income' | 'expense'
export interface Transaction {
  id: string; user_id: string; type: TransactionType; category: string
  description: string; amount: number; transaction_date: string; created_at?: string
}
export interface InventoryItem {
  id: string; user_id: string; name: string; category: string
  quantity: number; unit: string; cost_price: number; min_stock: number
}

export type Page =
  | 'dashboard'
  | 'transactions'
  | 'inventory'
  | 'reports'