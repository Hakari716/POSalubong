import { CartItem } from '../types'

interface CartProps {
  items: CartItem[]
  onRemove: (productId: number) => void
  onUpdateQuantity: (productId: number, quantity: number) => void
}

export default function Cart({ items, onRemove, onUpdateQuantity }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  if (items.length === 0) {
    return (
      <div className="p-8 bg-secondary h-full flex flex-col items-center justify-center">
        <span className="text-6xl mb-4">🛒</span>
        <h2 className="text-3xl font-bold text-dark mb-2">Your Cart is Empty</h2>
        <p className="text-dark/60">Add some products to get started</p>
      </div>
    )
  }

  return (
    <div className="p-8 bg-secondary h-full overflow-y-auto">
      <h2 className="text-3xl font-bold text-dark mb-8">Shopping Cart</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-border">
            <table className="w-full">
              <thead className="bg-accent border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-white font-semibold">Product</th>
                  <th className="px-6 py-3 text-center text-white font-semibold">Price</th>
                  <th className="px-6 py-3 text-center text-white font-semibold">Quantity</th>
                  <th className="px-6 py-3 text-right text-white font-semibold">Total</th>
                  <th className="px-6 py-3 text-center text-white font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border-b hover:bg-gray-light">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-dark">{item.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-dark">₱{item.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-center">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
                        className="w-16 px-2 py-1 border border-gray-border rounded text-center text-dark"
                      />
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-dark">
                      ₱{(item.price * item.quantity).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => onRemove(item.id)}
                        className="px-3 py-1 border-2 border-accent bg-accent/10 text-dark rounded hover:bg-accent/20 transition-colors"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20 border border-gray-border">
            <h3 className="text-xl font-bold text-dark mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-6 pb-6 border-b border-gray-border">
              <div className="flex justify-between">
                <span className="text-dark/60">Subtotal</span>
                <span className="font-semibold text-dark">₱{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark/60">Tax (10%)</span>
                <span className="font-semibold text-dark">₱{tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between mb-6">
              <span className="text-lg font-bold text-dark">Total</span>
              <span className="text-2xl font-bold text-accent">₱{total.toFixed(2)}</span>
            </div>

            <button className="w-full border-2 border-accent bg-accent/10 text-dark py-3 rounded-lg font-semibold hover:bg-accent/20 transition-colors">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
