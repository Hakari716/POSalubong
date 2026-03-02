import { CartItem } from '../types'

interface CheckoutProps {
  items: CartItem[]
  onCheckout: () => void
}

export default function Checkout({ items, onCheckout }: CheckoutProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  if (items.length === 0) {
    return (
      <div className="p-8 bg-secondary h-full flex flex-col items-center justify-center">
        <span className="text-6xl mb-4">💳</span>
        <h2 className="text-3xl font-bold text-dark mb-2">No Items to Checkout</h2>
        <p className="text-dark/60">Add items to your cart first</p>
      </div>
    )
  }

  return (
    <div className="p-8 bg-secondary h-full overflow-y-auto">
      <h2 className="text-3xl font-bold text-dark mb-8">Checkout</h2>

      <div className="max-w-4xl mx-auto">
        <form className="space-y-8">
          {/* Billing Information */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-border">
            <h3 className="text-xl font-bold text-dark mb-6">Billing Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-dark mb-2">First Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-2">Last Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark"
                  placeholder="Doe"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-dark mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark"
                  placeholder="john@example.com"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-dark mb-2">Address</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark"
                  placeholder="123 Main Street"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-2">City</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark"
                  placeholder="New York"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark mb-2">ZIP Code</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark"
                  placeholder="10001"
                />
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-border">
            <h3 className="text-xl font-bold text-dark mb-6">Payment Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark mb-2">Card Number</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark"
                  placeholder="1234 5678 9012 3456"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark mb-2">Expiry Date</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark"
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-2">CVV</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-dark"
                    placeholder="123"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Review */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-border">
            <h3 className="text-xl font-bold text-dark mb-6">Order Review</h3>
            
            <div className="space-y-2 mb-6 pb-6 border-b border-gray-border">
              {items.map(item => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-dark">{item.name} x {item.quantity}</span>
                  <span className="font-semibold text-dark">₱{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-dark/60">Subtotal</span>
                <span className="font-semibold text-dark">₱{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark/60">Tax (10%)</span>
                <span className="font-semibold text-dark">₱{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-gray-border pt-2">
                <span className="text-dark">Total</span>
                <span className="text-accent">₱{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full border-2 border-accent bg-accent/10 text-dark py-3 rounded-lg font-semibold hover:bg-accent/20 transition-colors"
            >
              Confirm and Pay
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
