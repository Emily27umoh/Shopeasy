import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

// ⭐ How many cards to show on each page. Change this number if you like.
const PER_PAGE = 5

const reasons = [
  'Fast & Reliable Delivery',
  'Secure Payments',
  'Easy Returns',
  '24/7 Support',
]

function formatPrice(amount) {
  return '₦' + Math.round(amount).toLocaleString('en-NG')
}

function ProductRow({ title, products, showWhy = false }) {
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const navigate = useNavigate()

  // ⭐ page = which page we are on. 0 is the first page, 1 is the second...
  const [page, setPage] = useState(0)

  // ⭐ How many pages do we need? 8 products / 5 per page = 1.6, rounded UP to 2
  const totalPages = Math.ceil(products.length / PER_PAGE)

  // ⭐ Cut out ONLY the products for the current page.
  // Page 0 = products 0 to 4. Page 1 = products 5 to 9. And so on.
  const visibleProducts = products.slice(page * PER_PAGE, (page + 1) * PER_PAGE)

  return (
    <div className="mb-10">
      {/* Title and the two arrow buttons */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">{title}</h2>

        <div className="flex items-center gap-2">
          {/* Small text like "1 / 2" so people know where they are */}
          <span className="text-sm text-gray-500 mr-1">
            {page + 1} / {totalPages}
          </span>

          {/* ⭐ Previous: go back one page. Disabled on the first page. */}
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 0}
            className="w-9 h-9 rounded-full border hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ‹
          </button>

          {/* ⭐ Next: go forward one page. Disabled on the last page. */}
          <button
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages - 1}
            className="w-9 h-9 rounded-full border hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ›
          </button>
        </div>
      </div>

      <div className={showWhy ? 'grid gap-6 lg:grid-cols-[1fr_15rem]' : ''}>
        <div className="min-w-0">
          {/* ⭐ A normal grid now, not a scrolling row:
              2 columns on phones, 3 on tablets, 5 on laptops */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* ⭐ We map over visibleProducts (only 5), not all products */}
            {visibleProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white border rounded-xl p-3 shadow-sm flex flex-col"
              >
                <div className="relative bg-white rounded-lg h-40 overflow-hidden">
                  <Link to={`/product/${p.id}`} className="block w-full h-full">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-contain p-2"
                    />
                  </Link>

                  {/* ⭐ THE WISHLIST HEART.
                      onClick runs toggleWishlist for THIS product.
                      isInWishlist(p.id) is true when the product is saved,
                      so we show a filled red heart. If not, an empty gray one. */}
                  <button
                    onClick={() => toggleWishlist(p)}
                    title="Save to wishlist"
                    className={`absolute top-2 right-2 bg-white border rounded-full w-8 h-8 text-lg ${
                      isInWishlist(p.id)
                        ? 'text-red-500'
                        : 'text-gray-400 hover:text-red-500'
                    }`}
                  >
                    {isInWishlist(p.id) ? '♥' : '♡'}
                  </button>
                </div>

               <h3 className="mt-3 font-semibold text-sm line-clamp-2 min-h-10">
                  <Link to={`/product/${p.id}`} className="hover:text-green-700">
                    {p.name}
                  </Link>
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  <span className="text-yellow-500">★</span> {p.rating} ({p.reviews} reviews)
                </p>

                <p className="mt-1 font-bold">{formatPrice(p.price)}</p>

                {/* Add to cart, then go to the Cart page */}
                <button
                  onClick={() => {
                    addToCart(p)
                    navigate('/cart')
                  }}
                  className="mt-auto w-full bg-green-700 text-white rounded-lg py-2 text-sm font-semibold hover:bg-green-800"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {showWhy && (
          <aside className="bg-green-50 rounded-xl p-5 h-fit">
            <h3 className="font-bold text-lg">Why Shop With Us?</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-center gap-2">
                  <span className="bg-green-700 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
                    ✓
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  )
}

export default ProductRow