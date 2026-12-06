import { useState } from 'react'
import { Link } from 'react-router-dom'
import LoginModal from './LoginModal'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

function Navbar() {
  // Switch that shows or hides the login pop-up (false = hidden)
  const [showLogin, setShowLogin] = useState(false)

  // totalItems = how many items are in the cart (for the number bubble)
  const { totalItems } = useCart()
  const { wishlist } = useWishlist()

  return (
    // justify-between spreads the 3 groups: left, middle and right
    <nav className="bg-emerald-600 text-white px-6 py-4 flex items-center justify-between">

      {/* GROUP 1 (left): the logo */}
      <Link to="/" className="text-xl font-bold">
        ShopEasy
      </Link>

      {/* GROUP 2 (middle): the page links. Cart is no longer here. */}
      <div className="flex gap-6">
        <Link to="/" className="hover:text-yellow-400">Home</Link>
        <Link to="/shop" className="hover:text-yellow-400">Shop</Link>
        <Link to="/services" className="hover:text-yellow-400">Services</Link>
        <Link to="/contact" className="hover:text-yellow-400">Contact</Link>
      </div>

      {/* GROUP 3 (right): the two buttons side by side */}
      <div className="flex items-center gap-3">
        {/* Wishlist heart button: opens the Wishlist page */}
        <Link
          to="/wishlist"
          title="Wishlist"
          className="relative text-2xl hover:text-red-400 px-1"
        >
          ♥
          {wishlist.length > 0 && (
            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {wishlist.length}
            </span>
          )}
</Link>

        {/* CART BUTTON: a Link styled like a button, so it opens the Cart page */}
        <Link to="/cart" className="flex items-center gap-2 bg-white w-full h-10 text-emerald-600 font-semibold px-4 py-2 rounded-md hover:bg-green-800" > Cart
        
          {/* The number bubble only shows when the cart has items */}
          {totalItems > 0 && (
            <span className="bg-white text-green-800 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Link>

        {/* LOGIN BUTTON: a real button that turns the pop-up switch on */}
        <button
          onClick={() => setShowLogin(true)}
          className="bg-white text-emerald-600 font-semibold px-4 py-2 rounded-md hover:bg-yellow-300"
        >
          Login
        </button>
      </div>

      {/* The login pop-up: only shows when showLogin is true */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </nav>
  )
}

export default Navbar