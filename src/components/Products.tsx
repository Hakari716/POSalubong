import { useState } from 'react'
import { Product } from '../types'

interface ProductsProps {
  products: Product[]
  onAddToCart: (product: Product, quantity: number) => void
}

export default function Products({ products, onAddToCart }: ProductsProps) {
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({})

  const handleAddToCart = (product: Product) => {
    const quantity = quantities[product.id] || 1
    if (quantity > 0) {
      onAddToCart(product, quantity)
      setQuantities({ ...quantities, [product.id]: 1 })
      alert(`${product.name} added to cart!`)
    }
  }

  return (
    <div className="p-8 bg-secondary h-full overflow-y-auto">
      <h2 className="text-3xl font-bold text-dark mb-6">Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-gray-border">
            <div className="bg-gray-light h-32 flex items-center justify-center border-b border-gray-border">
              <span className="text-4xl">📦</span>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-dark text-lg">{product.name}</h3>
              <div className="flex justify-between items-center mb-4 mt-2">
                <span className="text-2xl font-bold text-accent">₱{product.price.toFixed(2)}</span>
                <span className={`text-sm font-medium ${product.quantity > 10 ? 'text-dark' : 'text-accent'}`}>
                  {product.quantity > 10 ? `${product.quantity} in stock` : `Only ${product.quantity} left`}
                </span>
              </div>
              <div className="flex gap-2 items-center mb-4">
                <input
                  type="number"
                  min="1"
                  max={product.quantity}
                  value={quantities[product.id] || 1}
                  onChange={(e) => setQuantities({ ...quantities, [product.id]: parseInt(e.target.value) })}
                  className="w-16 px-2 py-1 border border-gray-border rounded text-center text-dark"
                />
                <span className="text-sm text-dark">qty</span>
              </div>
              <button
                onClick={() => handleAddToCart(product)}
                disabled={product.quantity === 0}
                className={`w-full py-2 rounded-lg font-semibold transition-all ${
                  product.quantity === 0
                    ? 'bg-gray-border text-dark/50 cursor-not-allowed'
                    : 'border-2 border-accent bg-accent/10 text-dark hover:bg-accent/20'
                }`}
              >
                {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
