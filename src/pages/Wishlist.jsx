import { Link, useNavigate } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

function formatPrice(amount) {
  return '₦' + Math.round(amount).toLocaleString('en-NG')
}

function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()
  const navigate = useNavigate()

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold">Your Wishlist</h1>
      <p className="text-sm text-gray-500 mt-1">
        {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
      </p>

      {wishlist.length === 0 ? (
        <div className="mt-8 bg-white border rounded-xl p-10 text-center">
          <p className="text-gray-600">You haven't saved anything yet.</p>
          <Link
            to="/shop"
            className="inline-block mt-4 bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {wishlist.map((p) => (
            <div
              key={p.id}
              className="bg-white border rounded-xl p-3 shadow-sm flex flex-col"
            >
              <Link to={`/product/${p.id}`}>
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-40 object-contain p-2"
                />
              </Link>

              <h2 className="mt-3 font-semibold text-sm line-clamp-2 min-h-10">
                <Link to={`/product/${p.id}`} className="hover:text-green-700">
                  {p.name}
                </Link>
              </h2>

              <p className="mt-1 font-bold">{formatPrice(p.price)}</p>

              <button
                onClick={() => {
                  addToCart(p)
                  navigate('/cart')
                }}
                className="mt-3 w-full bg-green-700 text-white rounded-lg py-2 text-sm font-semibold hover:bg-green-800"
              >
                Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(p)}
                className="mt-2 w-full border rounded-lg py-2 text-sm hover:bg-gray-100"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist