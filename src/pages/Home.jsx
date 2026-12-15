import Hero from '../components/Hero'
import Categories from '../components/Categories'
import TrendingProducts from '../components/TrendingProducts'
import Newsletter from "../components/Newsletter";


function Home() {
  return (
    <div>
      <Hero />
      <Categories />
      <TrendingProducts />
      <Newsletter />

     
    </div>
  )
}

export default Home