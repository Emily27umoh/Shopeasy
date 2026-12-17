import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

// The API prices are in dollars. One rate is used for the card AND the cart,
// so the price always matches.
const NAIRA_RATE = 1500;

// The category pills. value = the word the API uses, label = what people see.
const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "men's clothing", label: "Men's Clothing" },
  { value: "women's clothing", label: "Women's Clothing" },
  { value: "jewelery", label: "Jewelry" },
  { value: "electronics", label: "Electronics" },
];

// Turns 25000 into ₦25,000
function formatPrice(amount) {
  return "₦" + Math.round(amount).toLocaleString("en-NG");
}

function Shop() {
  const heroFiles = import.meta.glob("../assets/shop/hero.jpg", {
    eager: true,
    import: "default",
  });
  const HERO_IMAGE = Object.values(heroFiles)[0];

  // If no picture is found, the banner stays solid green and this tells you why
  if (!HERO_IMAGE) {
    console.warn("Shop hero image not found. Save it as src/assets/shop/hero.jpg");
  }
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();

  // Memory boxes: the products, waiting, problems, and the three filters
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  // Fetch the products once, when the page opens
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("Request failed");
        }
        const data = await response.json();

        // Reshape each product so it matches what our cart expects.
        // ⭐ price is already in NAIRA here, so the cart gets the right number.
        const cleaned = data.map((item) => ({
          id: item.id,
          name: item.title,
          image: item.image,
          category: item.category,
          rating: item.rating?.rate ?? 0,
          reviews: item.rating?.count ?? 0,
          price: Math.round(item.price * NAIRA_RATE),
        }));

        setProducts(cleaned);
      } catch (err) {
        console.error(err);
        setError("Could not load products. Check your internet and try again.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // ⭐ Keep only the products that match the category AND the search words,
  // then sort them. (filter makes a new list, so sorting it is safe.)
  const shown = products
    .filter((p) => category === "all" || p.category === category)
    .filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return 0; // "featured" = the original order
    });

  // How many products are in a category (for the number on each pill)
  function countFor(value) {
    if (value === "all") return products.length;
    return products.filter((p) => p.category === value).length;
  }

  function clearFilters() {
    setSearch("");
    setCategory("all");
    setSort("featured");
  }

  // ⭐ Add to the shared cart, then open the Cart page
  function handleAddToCart(product) {
    addToCart(product);
    navigate("/cart");
  }

  return (
    <div className="bg-gray-50">
     {/* BANNER with a background image */}
      <section
        className="relative bg-green-800 bg-cover bg-center text-white"
        style={HERO_IMAGE ? { backgroundImage: `url('${HERO_IMAGE}')` } : undefined}
      >
        {/* OVERLAY: a see-through dark layer so the text is easy to read.
            Use a smaller number for a lighter photo (bg-black/40)
            or a bigger one for darker (bg-black/75). */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* CONTENT: "relative" lifts it above the overlay */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-24 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">Shop</h1>
          <p className="mt-2 text-gray-100">
            Find the products you love at great prices.
          </p>

          
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* CATEGORY PILLS (scroll sideways on small phones) */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold border ${
                category === c.value
                  ? "bg-green-700 text-white border-green-700"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {c.label}{" "}
              <span className="opacity-70">({countFor(c.value)})</span>
            </button>
          ))}
        </div>

        {/* TOOLBAR: result count and sort */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm text-gray-500">
            {loading
              ? "Loading..."
              : `${shown.length} ${shown.length === 1 ? "product" : "products"}`}
          </p>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
            className="border rounded-lg px-3 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-green-700"
          >
            <option value="featured">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* LOADING: grey placeholder cards */}
        {loading && (
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-xl bg-gray-200 animate-pulse"
              ></div>
            ))}
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="mt-8 text-center">
            <p className="text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-3 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800"
            >
              Try again
            </button>
          </div>
        )}

        {/* NOTHING MATCHED */}
        {!loading && !error && shown.length === 0 && (
          <div className="mt-8 bg-white border rounded-xl p-10 text-center">
            <p className="text-gray-600">No products found.</p>
            <button
              onClick={clearFilters}
              className="mt-4 bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* THE PRODUCT GRID: 2 columns on phones, 3 on tablets, 4 on laptops */}
        {!loading && !error && shown.length > 0 && (
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {shown.map((p) => (
              // ONE card = ONE big box
              <div
                key={p.id}
                className="bg-white rounded-xl border p-3 sm:p-4 flex flex-col hover:shadow-lg transition"
              >
                {/* IMAGE (opens the product page) with the wishlist heart on top */}
                <div className="relative h-40 sm:h-48">
                  <Link to={`/product/${p.id}`} className="block w-full h-full">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-contain"
                    />
                  </Link>

                  <button
                    onClick={() => toggleWishlist(p)}
                    title="Save to wishlist"
                    aria-label="Save to wishlist"
                    className={`absolute top-0 right-0 bg-white border rounded-full w-8 h-8 text-lg ${
                      isInWishlist(p.id)
                        ? "text-red-500"
                        : "text-gray-400 hover:text-red-500"
                    }`}
                  >
                    {isInWishlist(p.id) ? "♥" : "♡"}
                  </button>
                </div>

                <p className="mt-3 text-xs text-emerald-700 capitalize">
                  {p.category}
                </p>

                {/* ⭐ THE TITLE LINKS TO THE PRODUCT DETAILS PAGE */}
                <h2 className="mt-1 font-semibold text-gray-800 text-sm sm:text-base line-clamp-2 min-h-10 sm:min-h-12">
                  <Link to={`/product/${p.id}`} className="hover:text-green-700">
                    {p.name}
                  </Link>
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  <span className="text-yellow-500">★</span> {p.rating} ({p.reviews})
                </p>

                <p className="text-lg font-bold text-gray-900 mt-2 mb-3">
                  {formatPrice(p.price)}
                </p>

                {/* ⭐ ADD TO CART: adds the item, then opens the Cart page */}
                <button
                  onClick={() => handleAddToCart(p)}
                  className="mt-auto w-full bg-green-700 text-white rounded-lg py-2.5 text-sm font-semibold hover:bg-green-800 transition"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Shop;