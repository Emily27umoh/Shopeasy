import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

// Keep this the SAME number as in TrendingProducts.jsx
const NAIRA_RATE = 1500

function formatPrice(amount) {
  return '₦' + Math.round(amount).toLocaleString('en-NG')
}

function ProductDetails() {
  // ⭐ useParams reads the :id from the address.
  // If the address is /product/5, then id is "5".
  const { id } = useParams()

  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const navigate = useNavigate()

  // The same three memory boxes as before: the data, waiting, and problems
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchProduct() {
      try {
        // ⭐ This time we ask the API for ONE product, using the id
        const response = await fetch(`https://fakestoreapi.com/products/${id}`)
        if (!response.ok) {
          throw new Error('Request failed')
        }
        const item = await response.json()

        // The API sends an empty reply if the id doesn't exist
        if (!item || !item.id) {
          throw new Error('Product not found')
        }

        // Reshape it so it matches what our cart expects
        setProduct({
          id: item.id,
          name: item.title,
          image: item.image,
          category: item.category,
          description: item.description,
          rating: item.rating.rate,
          reviews: item.rating.count,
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
  }, [id]) // ⭐ [id] means: run again if the id in the address changes

  // Show a message while waiting
  if (loading) {
    return <p className="p-6 text-gray-500">Loading product...</p>
  }

  // Show a message if something went wrong
  if (error) {
    return (
      <div className="p-6">
        <p className="text-red-600">{error}</p>
        <Link to="/shop" className="inline-block mt-4 text-green-700 font-semibold hover:underline" > Back to shop </Link>
      </div>
    )
  }

  // If we got here, we have the product, so show it
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <Link to="/shop" className="text-green-700 font-semibold hover:underline">
         Back to shop
      </Link>

      {/* Two columns on laptops (md), stacked on phones */}
      <div className="mt-6 grid gap-8 md:grid-cols-2">

        {/* LEFT: the big image */}
        <div className="bg-white border rounded-xl p-6 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-96 w-full object-contain"
          />
        </div>

        {/* RIGHT: the information */}
        <div>
          <p className="text-sm uppercase tracking-wide text-gray-500">
            {product.category}
          </p>

          <h1 className="mt-2 text-2xl md:text-3xl font-bold">{product.name}</h1>

          <p className="mt-3 text-sm text-gray-600">
            <span className="text-yellow-500">★</span> {product.rating} (
            {product.reviews} reviews)
          </p>

          <p className="mt-4 text-3xl font-bold">{formatPrice(product.price)}</p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button onClick={() => {
                addToCart(product)
                navigate('/cart')
              }}
              className="flex-1 bg-green-700 text-white font-semibold py-3 rounded-lg hover:bg-green-800" > Add to Cart
            </button>

            <button onClick={() => toggleWishlist(product)} className={`border font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 ${ isInWishlist(product.id) ? 'text-red-500' : 'text-gray-700' }`} >
              {isInWishlist(product.id) ? '♥ Saved' : '♡ Save'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails