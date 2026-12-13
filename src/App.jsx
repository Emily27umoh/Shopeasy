import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Services from './pages/Services'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Shop from './pages/Shop'
import Wishlist from './pages/Wishlist'
import ProductDetails from './pages/ProductDetails'
import Newsletter from  './components/Newsletter'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Footer from './components/Footer'


function App() {
  return (
    <div>
      <Navbar />

      <main className=" flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </main>
      <Newsletter />
      <Footer />
    </div>
  )
}

export default App