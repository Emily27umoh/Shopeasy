// Tools from React and React Router
import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'

// Our shared cart (so "Add to Cart" works)
import { useCart } from '../context/CartContext'

// The API prices are in dollars. Keep this the SAME number as in TrendingProducts.jsx
const NAIRA_RATE = 1500

// Turns 25000 into ₦25,000
function formatPrice(amount) {
  return '₦' + Math.round(amount).toLocaleString('en-NG')
}

function ProductDetails() {
  // ⭐ useParams reads the number from the address.
  // If the address is /product/5, then id is "5".
  const { id } = useParams()

  const { addToCart } = useCart()
  const navigate = useNavigate()

  // Memory box 1: the product (starts empty)
  const [product, setProduct] = useState(null)
  // Memory box 2: are we still waiting for the API?
  const [loading, setLoading] = useState(true)
  // Memory box 3: did something go wrong?
  const [error, setError] = useState(null)

  // Runs when the page opens (and again if the id changes)
  useEffect(() => {
    async function fetchProduct() {
      try {
        // Handy for checking: this prints the id in the Console (F12).
        // You can delete this line later.
        console.log('Fetching product with id:', id)

        // ⭐ Ask the API for ONE product, using the id from the address
        const response = await fetch('https://fakestoreapi.com/products/' + id)

        if (!response.ok) {
          throw new Error('Request failed')
        }

        const item = await response.json()

        // If the API sent nothing useful, treat it as "not found"
        if (!item || !item.id) {
          throw new Error('Product not found')
        }

        // Keep only what we need, with names that match our cart
        setProduct({
          id: item.id,
          name: item.title,
          image: item.image,
          category: item.category,
          description: item.description,
          rating: item.rating?.rate ?? 0,
          reviews: item.rating?.count ?? 0,
          price: item.price * NAIRA_RATE,
        })
      } catch (err) {
        console.error(err)
        setError('Could not load this product.')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  // 1) Still waiting: show a message
  if (loading) {
    return <p className="p-6 text-gray-500">Loading product...</p>
  }

  // 2) Something went wrong: show a message and a way back
  if (error || !product) {
    return (
      <div className="p-6">
        <p className="text-red-600">{error || 'Product not found.'}</p>
        <Link
          to="/shop"
          className="inline-block mt-4 text-green-700 font-semibold hover:underline"
        >
          ← Back to shop
        </Link>
      </div>
    )
  }

  // 3) Everything is fine: show the product
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <Link to="/shop" className="text-green-700 font-semibold hover:underline">
        Back to shop
      </Link>

      {/* Two columns on laptops, stacked on phones */}
      <div className="mt-6 grid gap-8 md:grid-cols-2">

        {/* LEFT: the big image */}
        <div className="bg-white border rounded-xl p-6 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-96 w-full object-contain"
          />
        </div>

        {/* RIGHT: the details */}
        <div>
          <p className="text-sm uppercase tracking-wide text-gray-500">
            {product.category}
          </p>

          <h1 className="mt-2 text-2xl md:text-3xl font-bold">
            {product.name}
          </h1>

          <p className="mt-3 text-sm text-gray-600">
            <span className="text-yellow-500">★</span> {product.rating} (
            {product.reviews} reviews)
          </p>

          <p className="mt-4 text-3xl font-bold">
            {formatPrice(product.price)}
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Add to cart, then open the Cart page */}
          <button
            onClick={() => {
              addToCart(product)
              navigate('/cart')
            }}
            className="mt-6 w-full bg-green-700 text-white font-semibold py-3 rounded-lg hover:bg-green-800"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails