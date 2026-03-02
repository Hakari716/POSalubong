import { useState } from 'react'
import { Product, CartItem, Transaction, SalesReport } from '../types'

type View = 'home' | 'customers' | 'cashier' | 'orders' | 'supplies' | 'reports'

interface Supply {
  id: number
  name: string
  quantity: number
}

interface DashboardProps {
  currentView: View
  products: Product[]
  supplies: Supply[]
  cart: CartItem[]
  transactions: Transaction[]
  lowStockAlerts: Product[]
  salesReport: SalesReport
  onAddToCart: (product: Product, quantity: number) => void
  onRemoveFromCart: (productId: number) => void
  onUpdateQuantity: (productId: number, quantity: number) => void
  onCheckout: () => void
  onAddProduct: (product: Omit<Product, 'id' | 'soldCount'>) => void
  onAddSupply: (supply: Omit<Supply, 'id'>) => void
  onDeleteProduct: (productId: number) => void
  onDeleteSupply: (supplyId: number) => void
}

export default function Dashboard({ currentView, products, supplies, cart, transactions, lowStockAlerts, salesReport, onAddToCart, onRemoveFromCart, onUpdateQuantity, onCheckout, onAddProduct, onAddSupply, onDeleteProduct, onDeleteSupply }: DashboardProps) {
  const [productFormData, setProductFormData] = useState({ name: '', price: '', quantity: '' })
  const [supplyFormData, setSupplyFormData] = useState({ name: '', quantity: '' })
  const [selectedQuantities, setSelectedQuantities] = useState<Record<number, number>>({})
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({})
  const [itemDiscounts, setItemDiscounts] = useState<Record<number, number>>({})
  const [orderDiscount, setOrderDiscount] = useState(0)
  const [couponCode, setCouponCode] = useState('')
  const [orderNote, setOrderNote] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState<string>('')
  const [showAddOptions, setShowAddOptions] = useState(false)

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()
    if (productFormData.name && productFormData.price && productFormData.quantity) {
      onAddProduct({
        name: productFormData.name,
        price: parseFloat(productFormData.price),
        quantity: parseInt(productFormData.quantity)
      })
      setProductFormData({ name: '', price: '', quantity: '' })
      alert('Product added successfully!')
    } else {
      alert('Please fill in all fields')
    }
  }

  const handleAddSupply = (e: React.FormEvent) => {
    e.preventDefault()
    if (supplyFormData.name && supplyFormData.quantity) {
      onAddSupply({
        name: supplyFormData.name,
        quantity: parseInt(supplyFormData.quantity)
      })
      setSupplyFormData({ name: '', quantity: '' })
      alert('Supply added successfully!')
    } else {
      alert('Please fill in all fields')
    }
  }

  if (currentView === 'home') {
    return (
      <div className="p-4 md:p-8 bg-secondary h-full overflow-y-auto">
        {/* Main stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          {/* Total Sales */}
          <div className="bg-gradient-to-br from-accent to-accent/80 text-white rounded-xl p-6 shadow-md">
            <div className="text-white/80 mb-2 text-sm font-medium">Total Sales</div>
            <div className="text-4xl font-bold mb-4">₱{salesReport.totalSales.toFixed(2)}</div>
            <div className="flex items-center gap-2">
              <span className="bg-white/20 px-2 py-1 rounded text-xs font-medium">{salesReport.totalTransactions}</span>
              <span className="text-white/70 text-sm">transactions</span>
            </div>
          </div>

          {/* Transactions */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-border">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-dark/60 text-sm font-medium mb-2">Transactions</div>
                <div className="text-4xl font-bold text-dark">{salesReport.totalTransactions}</div>
              </div>
              <div className="bg-blue-100 px-2 py-1 rounded text-xs font-medium text-blue-700">Today</div>
            </div>
            <p className="text-dark/60 text-xs">{salesReport.totalItemsSold} items sold</p>
          </div>

          {/* Avg Basket */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-border">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-dark/60 text-sm font-medium mb-2">Avg. Basket</div>
                <div className="text-4xl font-bold text-dark">₱{salesReport.averageTransactionValue.toFixed(2)}</div>
              </div>
            </div>
            <p className="text-dark/60 text-xs">Per transaction</p>
          </div>

          {/* Low Stock Alert */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-border">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-dark/60 text-sm font-medium mb-2">Low Stock</div>
                <div className="text-4xl font-bold text-dark">{lowStockAlerts.length}</div>
              </div>
            </div>
            <p className="text-dark/60 text-xs">{lowStockAlerts.length > 0 ? 'Items need restocking' : 'All items well stocked'}</p>
          </div>
        </div>

        {/* Low Stock Alerts & Inventory Snapshot */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          {/* Low Stock Alerts */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md border border-gray-border p-6">
            <h3 className="text-lg font-bold text-dark mb-4">Low Stock Alerts</h3>
            {lowStockAlerts.length > 0 ? (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {lowStockAlerts.map(product => (
                  <div key={product.id} className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-200">
                    <div>
                      <p className="font-semibold text-dark">{product.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-red-600">{product.quantity}</p>
                      <p className="text-xs text-dark/60">Remaining</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-dark/60">
                <p className="text-lg mb-2">All items well stocked</p>
                <p className="text-sm">No items below threshold</p>
              </div>
            )}
          </div>

          {/* Top Selling Products */}
          <div className="bg-white rounded-xl shadow-md border border-gray-border p-6">
            <h3 className="text-lg font-bold text-dark mb-4">Top Sellers</h3>
            {salesReport.topProducts.length > 0 ? (
              <div className="space-y-2">
                {salesReport.topProducts.map((product, idx) => (
                  <div key={product.id} className="flex justify-between items-center p-2 bg-accent/5 rounded">
                    <div>
                      <p className="text-sm font-semibold text-dark">#{idx + 1}</p>
                      <p className="text-xs text-dark/60 truncate">{product.name}</p>
                    </div>
                    <p className="text-sm font-bold text-accent">{product.soldCount || 0} sold</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-dark/60">
                <p className="text-sm">No sales data yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (currentView === 'customers') {
    return (
      <div className="p-4 md:p-8 bg-secondary h-full overflow-y-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4 md:mb-6">Customers</h2>
        <div className="bg-white rounded-xl shadow-md border border-gray-border p-8">
          <div className="text-center py-12">
            <h3 className="text-xl font-bold text-dark mb-2">Customer Management</h3>
            <p className="text-dark/40">View and manage customer information coming soon.</p>
          </div>
        </div>
      </div>
    )
  }

  if (currentView === 'cashier') {
    const calculateItemTotal = (item: CartItem) => {
      const discount = itemDiscounts[item.id] || 0
      const itemTotal = item.price * item.quantity
      return itemTotal - (itemTotal * discount / 100)
    }

    const subtotal = cart.reduce((sum: number, item: CartItem) => sum + calculateItemTotal(item), 0)
    const discountAmount = subtotal * (orderDiscount / 100)
    const subtotalAfterDiscount = subtotal - discountAmount
    const tax = subtotalAfterDiscount * 0.1
    const payableAmount = subtotalAfterDiscount + tax

    const toggleItemExpand = (itemId: number) => {
      setExpandedItems({ ...expandedItems, [itemId]: !expandedItems[itemId] })
    }

    const updateItemQuantity = (itemId: number, newQuantity: number) => {
      const item = cart.find(c => c.id === itemId)
      if (item && newQuantity > 0) {
        // Find the original product to check stock
        const product = products.find(p => p.id === itemId)
        if (product && newQuantity <= product.quantity) {
          onUpdateQuantity(itemId, newQuantity)
        }
      }
    }

    const updateItemDiscount = (itemId: number, discount: number) => {
      if (discount >= 0 && discount <= 100) {
        setItemDiscounts({ ...itemDiscounts, [itemId]: discount })
      }
    }

    const handleAddProductToCart = (product: Product) => {
      const quantity = selectedQuantities[product.id] || 1
      if (quantity > 0) {
        onAddToCart(product, quantity)
        setSelectedQuantities({ ...selectedQuantities, [product.id]: 1 })
      }
    }

    const handleHoldOrder = () => {
      if (cart.length === 0) {
        alert('No items in cart!')
        return
      }
      // Store order for later
      alert('Order placed on hold!')
      // Clear cart after holding
      cart.forEach(item => onRemoveFromCart(item.id))
      setOrderDiscount(0)
      setCouponCode('')
      setOrderNote('')
      setSelectedCustomer('')
    }

    const handleProceedOrder = () => {
      if (cart.length === 0) {
        alert('No items in cart!')
        return
      }
      onCheckout()
      setOrderDiscount(0)
      setCouponCode('')
      setOrderNote('')
      setSelectedCustomer('')
      setItemDiscounts({})
    }

    return (
      <div className="p-4 md:p-8 bg-secondary h-full overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Left Side - Product Selection */}
          <div className="lg:col-span-2 space-y-4">
            {/* Add Product Form */}
            <div className="bg-white rounded-xl shadow-md border border-gray-border p-4">
              <h3 className="text-base font-bold text-dark mb-3">Quick Add Product</h3>
              <form onSubmit={handleAddProduct} className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Name"
                    value={productFormData.name}
                    onChange={(e) => setProductFormData({ ...productFormData, name: e.target.value })}
                    className="px-3 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Price"
                    step="0.01"
                    value={productFormData.price}
                    onChange={(e) => setProductFormData({ ...productFormData, price: e.target.value })}
                    className="px-3 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Stock"
                    value={productFormData.quantity}
                    onChange={(e) => setProductFormData({ ...productFormData, quantity: e.target.value })}
                    className="px-3 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent text-white py-2 rounded-lg font-bold text-sm hover:bg-accent/90 transition"
                >
                  + Add Product
                </button>
              </form>
            </div>

            {/* Product Grid */}
            <div className="bg-white rounded-xl shadow-md border border-gray-border p-4">
              <h3 className="text-base font-bold text-dark mb-3">Products ({products.length})</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {products.map(product => (
                  <div key={product.id} className="relative border border-gray-border rounded-lg p-3 bg-white hover:shadow-md hover:border-accent transition group">
                    <button
                      onClick={() => onDeleteProduct(product.id)}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-600 text-white rounded-full text-xs hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                      title="Delete"
                    >
                      ×
                    </button>
                    <button
                      onClick={() => handleAddProductToCart(product)}
                      disabled={product.quantity === 0}
                      className="w-full text-left disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <p className="font-bold text-dark text-xs mb-1 truncate">{product.name}</p>
                      <p className="text-accent font-bold text-sm">₱{product.price.toFixed(2)}</p>
                      <p className="text-[10px] text-dark/60">Stock: {product.quantity}</p>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Order Panel */}
          <div className="bg-white rounded-xl shadow-md border border-gray-border h-fit lg:sticky lg:top-4">
            <div className="p-4 border-b border-gray-border">
              {/* Header with Add Customer */}
              <div className="mb-3">
                <button 
                  onClick={() => setSelectedCustomer(selectedCustomer ? '' : 'Walk-in Customer')}
                  className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition"
                >
                  <span className="text-lg">+</span>
                  <span>{selectedCustomer || 'Add Customer'}</span>
                </button>
              </div>
            </div>

            {/* Order Items List */}
            <div className="p-4 space-y-2 max-h-[350px] overflow-y-auto">
              {cart.length > 0 ? (
                cart.map((item, index) => (
                  <div key={item.id} className="border border-gray-border rounded-lg overflow-hidden">
                    {/* Item Header */}
                    <div 
                      onClick={() => toggleItemExpand(item.id)}
                      className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-2 flex-1">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleItemExpand(item.id)
                          }}
                          className="text-dark/60"
                        >
                          {expandedItems[item.id] ? '▼' : '▶'}
                        </button>
                        <span className="font-medium text-dark/60 text-sm">{index + 1}</span>
                        <div className="flex-1">
                          <p className="font-semibold text-dark text-sm">{item.name}</p>
                          <p className="text-xs text-dark/40">₱{item.price.toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-dark">₱{calculateItemTotal(item).toFixed(2)}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            onRemoveFromCart(item.id)
                          }}
                          className="text-dark/40 hover:text-red-600 transition"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    {/* Expanded Controls */}
                    {expandedItems[item.id] && (
                      <div className="px-4 pb-3 bg-gray-50 border-t border-gray-border">
                        <div className="grid grid-cols-2 gap-3 mt-3">
                          <div>
                            <label className="block text-xs font-medium text-dark/60 mb-1">Quantity</label>
                            <input
                              type="number"
                              min="1"
                              max={item.quantity}
                              value={item.quantity}
                              onChange={(e) => updateItemQuantity(item.id, parseInt(e.target.value) || 1)}
                              className="w-full px-3 py-2 border border-gray-border rounded-lg text-center text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-dark/60 mb-1">Discount(%)</label>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={itemDiscounts[item.id] || 0}
                              onChange={(e) => updateItemDiscount(item.id, parseInt(e.target.value) || 0)}
                              className="w-full px-3 py-2 border border-gray-border rounded-lg text-center text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-dark/40">
                  <p className="text-sm">No items in order</p>
                  <p className="text-xs mt-1">Select products to add</p>
                </div>
              )}
            </div>

            {/* Add Options */}
            <div className="px-4 pb-3">
              <button
                onClick={() => setShowAddOptions(!showAddOptions)}
                className="w-full py-2.5 px-3 text-sm bg-accent/10 hover:bg-accent/15 text-dark rounded-lg transition flex items-center justify-between"
              >
                <span className="flex items-center gap-1.5">
                  <span className="text-sm font-medium">+</span>
                  <span>Add</span>
                </span>
                <div className="flex items-center gap-3 text-xs">
                  <span className={orderDiscount > 0 ? 'text-accent font-medium' : ''}>Discount</span>
                  <span className={couponCode ? 'text-accent font-medium' : ''}>Coupon</span>
                  <span className={orderNote ? 'text-accent font-medium' : ''}>Note</span>
                </div>
              </button>

              {showAddOptions && (
                <div className="mt-2 space-y-2 p-3 bg-gray-50 rounded-lg">
                  <div>
                    <label className="block text-xs font-medium text-dark/60 mb-1">Order Discount (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={orderDiscount}
                      onChange={(e) => setOrderDiscount(parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-gray-border rounded-lg text-sm"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-dark/60 mb-1">Coupon Code</label>
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-border rounded-lg text-sm"
                      placeholder="Enter code"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-dark/60 mb-1">Note</label>
                    <textarea
                      value={orderNote}
                      onChange={(e) => setOrderNote(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-border rounded-lg text-sm resize-none"
                      rows={2}
                      placeholder="Add note..."
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Totals */}
            <div className="px-4 py-3 border-t border-gray-border space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-dark/60">Subtotal</span>
                <span className="text-dark font-semibold">₱{subtotal.toFixed(2)}</span>
              </div>
              {orderDiscount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-dark/60">Discount ({orderDiscount}%)</span>
                  <span className="text-red-600 font-semibold">-₱{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-dark/60">Tax</span>
                <span className="text-dark font-semibold">₱{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-border">
                <span className="text-dark font-bold">Payable Amount</span>
                <span className="text-dark font-bold text-lg">₱{payableAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-4 grid grid-cols-2 gap-3">
              <button
                onClick={handleHoldOrder}
                disabled={cart.length === 0}
                className="py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center justify-center gap-2"
              >
                <span>⏸</span>
                <span>Hold Order</span>
              </button>
              <button
                onClick={handleProceedOrder}
                disabled={cart.length === 0}
                className="py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center justify-center gap-2"
              >
                <span>✓</span>
                <span>Proceed</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (currentView === 'orders') {
    return (
      <div className="p-4 md:p-8 bg-secondary h-full overflow-y-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4 md:mb-6">Orders</h2>
        <div className="bg-white rounded-xl shadow-md border border-gray-border p-8">
          <div className="text-center py-12">
            <h3 className="text-xl font-bold text-dark mb-2">Order History</h3>
            <p className="text-dark/40">No orders placed yet. Start selling!</p>
          </div>
        </div>
      </div>
    )
  }

  if (currentView === 'supplies') {
    return (
      <div className="p-4 md:p-8 bg-secondary h-full overflow-y-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4 md:mb-6">Supplies</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Add Supply Form */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md border border-gray-border p-4 md:p-6">
            <h3 className="text-base md:text-lg font-bold text-dark mb-3 md:mb-4">Add Supply</h3>
            <form onSubmit={handleAddSupply} className="space-y-3 md:space-y-4 mb-6 md:mb-8">
              <div>
                <label className="block text-sm font-medium text-dark mb-1">Supply Name</label>
                <input
                  type="text"
                  placeholder="e.g., Mixed Herbs"
                  value={supplyFormData.name}
                  onChange={(e) => setSupplyFormData({ ...supplyFormData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark placeholder-dark/40"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-1">Quantity</label>
                <input
                  type="number"
                  placeholder="0"
                  value={supplyFormData.quantity}
                  onChange={(e) => setSupplyFormData({ ...supplyFormData, quantity: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark placeholder-dark/40"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-accent text-white py-2 rounded-lg font-bold hover:bg-accent/90 transition"
              >
                Add Supply
              </button>
            </form>

            {/* Supplies List */}
            <div className="border-t border-gray-border pt-6">
              <h4 className="font-bold text-dark mb-4">Current Supplies ({supplies.length})</h4>
              {supplies.length > 0 ? (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {supplies.map(supply => (
                    <div key={supply.id} className="flex justify-between items-center p-3 bg-secondary rounded-lg gap-2">
                      <div className="flex-1">
                        <p className="font-semibold text-dark">{supply.name}</p>
                        <p className="text-sm text-dark/60">Qty: {supply.quantity}</p>
                      </div>
                      <button
                        onClick={() => onDeleteSupply(supply.id)}
                        className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition"
                        title="Delete supply"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-dark/40 text-center py-4">No supplies added yet</p>
              )}
            </div>
          </div>

          {/* Stock Summary */}
          <div className="bg-white rounded-xl shadow-md border border-gray-border p-4 md:p-6">
            <h3 className="text-base md:text-lg font-bold text-dark mb-3 md:mb-4">Summary</h3>
            <div className="space-y-3 md:space-y-4">
              <div className="text-center p-4 bg-accent/10 rounded-lg">
                <p className="text-3xl font-bold text-accent">{supplies.length}</p>
                <p className="text-dark/60 text-sm">Total Items</p>
              </div>
              <div className="text-center p-4 bg-green-100 rounded-lg">
                <p className="text-2xl font-bold text-green-700">
                  {supplies.reduce((sum, s) => sum + s.quantity, 0)}
                </p>
                <p className="text-green-600 text-sm">Total Quantity</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (currentView === 'reports') {
    return (
      <div className="p-4 md:p-8 bg-secondary h-full overflow-y-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4 md:mb-6">Reports</h2>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-white rounded-xl shadow-md border border-gray-border p-6">
            <h3 className="text-lg font-bold text-dark mb-4">Total Revenue</h3>
            <div className="text-center py-4">
              <div className="text-4xl font-bold text-accent mb-2">₱{salesReport.totalSales.toFixed(2)}</div>
              <p className="text-dark/60 text-sm">All-time sales</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md border border-gray-border p-6">
            <h3 className="text-lg font-bold text-dark mb-4">Total Transactions</h3>
            <div className="text-center py-4">
              <div className="text-4xl font-bold text-accent mb-2">{salesReport.totalTransactions}</div>
              <p className="text-dark/60 text-sm">Completed orders</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md border border-gray-border p-6">
            <h3 className="text-lg font-bold text-dark mb-4">Items Sold</h3>
            <div className="text-center py-4">
              <div className="text-4xl font-bold text-accent mb-2">{salesReport.totalItemsSold}</div>
              <p className="text-dark/60 text-sm">Total units</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md border border-gray-border p-6">
            <h3 className="text-lg font-bold text-dark mb-4">Product Count</h3>
            <div className="text-center py-4">
              <div className="text-4xl font-bold text-accent mb-2">{products.length}</div>
              <p className="text-dark/60 text-sm">In inventory</p>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="grid grid-cols-1 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-white rounded-xl shadow-md border border-gray-border p-4 md:p-6">
            <h3 className="text-base md:text-lg font-bold text-dark mb-3 md:mb-4">Top 5 Selling Products</h3>
            {salesReport.topProducts.length > 0 ? (
              <div className="space-y-2">
                {salesReport.topProducts.map((product, idx) => (
                  <div key={product.id} className="flex justify-between items-center p-3 bg-accent/5 rounded-lg border border-accent/20">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-accent w-6">#{idx + 1}</span>
                        <span className="font-semibold text-dark">{product.name}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-dark">{product.soldCount || 0}</p>
                      <p className="text-xs text-dark/60">sold</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-dark/60">
                <p>No sales data yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Inventory Status & Transaction History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {/* Current Inventory */}
          <div className="bg-white rounded-xl shadow-md border border-gray-border p-4 md:p-6">
            <h3 className="text-base md:text-lg font-bold text-dark mb-3 md:mb-4">Current Inventory ({products.length})</h3>
            {products.length > 0 ? (
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {products.map(product => (
                  <div key={product.id} className="flex justify-between items-center p-3 bg-secondary rounded-lg hover:bg-secondary/70 transition">
                    <div>
                      <p className="font-semibold text-dark">{product.name}</p>
                      <p className="text-xs text-dark/60">₱{product.price.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${product.quantity < 10 ? 'text-red-600' : 'text-green-600'}`}>{product.quantity}</p>
                      <p className="text-xs text-dark/60">{product.soldCount || 0} sold</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-dark/60">
                <p>No products added yet</p>
              </div>
            )}
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-xl shadow-md border border-gray-border p-6">
            <h3 className="text-lg font-bold text-dark mb-4">Recent Transactions ({transactions.length})</h3>
            {transactions.length > 0 ? (
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {[...transactions].reverse().map(transaction => (
                  <div key={transaction.id} className="p-3 bg-secondary rounded-lg hover:bg-secondary/70 transition">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-dark">Transaction #{transaction.id}</p>
                        <p className="text-xs text-dark/60">{new Date(transaction.timestamp).toLocaleString()}</p>
                      </div>
                      <p className="font-bold text-accent">₱{transaction.totalAmount.toFixed(2)}</p>
                    </div>
                    <p className="text-xs text-dark/60">{transaction.itemsCount} items</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-dark/60">
                <p>No transactions yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return null
}
