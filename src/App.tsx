import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import { Product, CartItem, Transaction, SalesReport } from './types'

type View = 'home' | 'customers' | 'cashier' | 'orders' | 'supplies' | 'reports'

interface Supply {
  id: number
  name: string
  quantity: number
}

const LOW_STOCK_THRESHOLD = 10

const defaultProducts: Product[] = [
  { id: 1, name: 'Product 1', price: 8.99, quantity: 25, soldCount: 0 },
  { id: 2, name: 'Product 2', price: 10.99, quantity: 15, soldCount: 0 },
  { id: 3, name: 'Product 3', price: 12.99, quantity: 10, soldCount: 0 },
  { id: 4, name: 'Product 4', price: 2.99, quantity: 30, soldCount: 0 },
  { id: 5, name: 'Product 5', price: 1.99, quantity: 40, soldCount: 0 },
  { id: 6, name: 'Product 6', price: 4.99, quantity: 12, soldCount: 0 },
]

function App() {
  const [currentView, setCurrentView] = useState<View>('home')
  const [cart, setCart] = useState<CartItem[]>([])
  const [products, setProducts] = useState<Product[]>(defaultProducts)
  const [supplies, setSupplies] = useState<Supply[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [lowStockAlerts, setLowStockAlerts] = useState<Product[]>([])

  const addToCart = (product: Product, quantity: number) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity }])
    }
  }

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      ))
    }
  }

  const addProduct = (product: Omit<Product, 'id' | 'soldCount'>) => {
    const newProduct: Product = {
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      ...product,
      soldCount: 0,
      lastRestockDate: new Date().toISOString().split('T')[0]
    }
    setProducts([...products, newProduct])
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Cart is empty!')
      return
    }

    // Calculate transaction total
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0)

    // Create transaction record
    const newTransaction: Transaction = {
      id: transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) + 1 : 1,
      timestamp: new Date().toISOString(),
      items: [...cart],
      totalAmount,
      itemsCount
    }

    // Update product inventory and sold count
    const updatedProducts = products.map(product => {
      const cartItem = cart.find(item => item.id === product.id)
      if (cartItem) {
        const newQuantity = product.quantity - cartItem.quantity
        return {
          ...product,
          quantity: newQuantity,
          soldCount: (product.soldCount || 0) + cartItem.quantity
        }
      }
      return product
    })

    // Check for low stock and add alerts
    const alerts = updatedProducts.filter(p => p.quantity < LOW_STOCK_THRESHOLD && p.quantity > 0)
    setLowStockAlerts(alerts)

    setProducts(updatedProducts)
    setTransactions([...transactions, newTransaction])
    setCart([])
    alert(`Order completed! Total: ₱${totalAmount.toFixed(2)} | Items: ${itemsCount}`)
    setCurrentView('home')
  }

  const generateSalesReport = (): SalesReport => {
    const totalSales = transactions.reduce((sum, t) => sum + t.totalAmount, 0)
    const totalTransactions = transactions.length
    const totalItemsSold = transactions.reduce((sum, t) => sum + t.itemsCount, 0)
    
    // Get top products 
    const topProducts = [...products]
      .sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0))
      .slice(0, 5)

    const averageTransactionValue = totalTransactions > 0 ? totalSales / totalTransactions : 0

    return {
      totalSales,
      totalTransactions,
      totalItemsSold,
      topProducts,
      averageTransactionValue
    }
  }

  const addSupply = (supply: Omit<Supply, 'id'>) => {
    const newSupply: Supply = {
      id: supplies.length > 0 ? Math.max(...supplies.map(s => s.id)) + 1 : 1,
      ...supply
    }
    setSupplies([...supplies, newSupply])
  }

  const deleteProduct = (productId: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== productId))
    }
  }

  const deleteSupply = (supplyId: number) => {
    if (confirm('Are you sure you want to delete this supply?')) {
      setSupplies(supplies.filter(s => s.id !== supplyId))
    }
  }

  return (
    <div className="h-screen flex flex-col bg-primary">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
        <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
          <Dashboard 
            currentView={currentView}
            products={products} 
            supplies={supplies}
            cart={cart}
            transactions={transactions}
            lowStockAlerts={lowStockAlerts}
            salesReport={generateSalesReport()}
            onAddToCart={addToCart}
            onRemoveFromCart={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onCheckout={handleCheckout}
            onAddProduct={addProduct}
            onAddSupply={addSupply}
            onDeleteProduct={deleteProduct}
            onDeleteSupply={deleteSupply}
          />
        </main>
      </div>
    </div>
  )
}

export default App
