import { createContext, useContext, useState, useEffect } from 'react'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  // Load the saved wishlist when the site opens (same trick as the cart)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('shopeasy-wishlist')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  // Save the wishlist every time it changes
  useEffect(() => {
    try {
      localStorage.setItem('shopeasy-wishlist', JSON.stringify(wishlist))
    } catch (err) {
      console.error(err)
    }
  }, [wishlist])

  // ⭐ Clicking the heart runs this.
  // If the product is already saved, remove it. If not, add it.
  function toggleWishlist(product) {
    const alreadySaved = wishlist.some((item) => item.id === product.id)

    if (alreadySaved) {
      setWishlist(wishlist.filter((item) => item.id !== product.id))
    } else {
      setWishlist([...wishlist, product])
    }
  }

  // Answers the question: "is this product in the wishlist?" (true or false)
  function isInWishlist(id) {
    return wishlist.some((item) => item.id === id)
  }

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWishlist() {
  return useContext(WishlistContext)
}