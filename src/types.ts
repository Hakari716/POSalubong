export interface Product {
  id: number
  name: string
  price: number
  quantity: number
  soldCount?: number
  lastRestockDate?: string
}

export interface CartItem extends Product {
  quantity: number
  discount?: number // percentage
}

export interface Customer {
  id: number
  name: string
  phone?: string
}

export interface OrderNote {
  discount: number // percentage
  couponCode: string
  note: string
  customer?: Customer
}

export interface Transaction {
  id: number
  timestamp: string
  items: CartItem[]
  totalAmount: number
  itemsCount: number
  status?: 'completed' | 'hold'
  orderNote?: OrderNote
}

export interface SalesReport {
  totalSales: number
  totalTransactions: number
  totalItemsSold: number
  topProducts: Product[]
  averageTransactionValue: number
}
