import { useState } from 'react'
import { Link } from 'react-router-dom'
import LoginModal from './LoginModal'
import { useCart } from '../context/CartContext'
// ⭐ New
import { useWishlist } from '../context/WishlistContext'

function Navbar() {
  const [showLogin, setShowLogin] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const { totalItems } = useCart()
  // ⭐ New: the list of saved products (we only need its length for the bubble)
  const { wishlist } = useWishlist()

  const links = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Shop', to: '/shop' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact', to: '/contact' },
  ]

  return (
    <nav className="bg-emerald-600 text-white">
      <div className="px-4 sm:px-6 py-4 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-3">
            {/* If you have no logo image, delete this <img> line. */}
            <img src="/logo.png" alt="ShopEasy logo" className="h-10 w-15 rounded" />
          </Link>

        {/* Page links: laptops only */}
        <div className="hidden md:flex gap-6">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="hover:text-yellow-400"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">

          {/* ⭐ WISHLIST BUTTON: always visible, on phones too.
              Clicking it opens the Wishlist page.
              The red number shows how many products are saved. */}
          <Link
            to="/wishlist"
            title="Wishlist"
            className="relative text-2xl px-1 hover:text-red-400"
          >
            ♥
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart button */}
          <Link
            to="/cart"
            className="flex items-center gap-2 bg-white text-emerald-600 font-semibold px-2 sm:px-4 py-2 rounded-md hover:bg-emerald-600 hover:text-white relative border border-gray-100 ">
            🛒 <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="absolute top-0 right-12 text-green-600 text-xs font-bold w-5 h-5 rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Login: laptops only */}
          <button
            onClick={() => setShowLogin(true)}
            className="hidden md:block bg-white text-emerald-600 font-semibold px-4 py-2 rounded-md hover:bg-emerald-600 hover:text-white border border-gray-100 cursor-pointer "
          >
            Login
          </button>

          {/* Hamburger: phones only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl px-2"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Phone menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-700 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-400"
            >
              {link.label}
            </Link>
          ))}

          <button
            onClick={() => {
              setMenuOpen(false)
              setShowLogin(true)
            }}
            className="bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded-md hover:bg-yellow-300"
          >
            Login
          </button>
        </div>
      )}

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </nav>
  )
}

export default Navbar