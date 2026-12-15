import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { shopCategories } from "../data/shopProducts";
import { getShopImage, placeholderImage } from "../data/shopImages";
import hero1 from "../assets/hero/hero-1.jpg";
import hero2 from "../assets/hero/hero-2.jpg";
import hero3 from "../assets/hero/hero-1.jpg";

// ---------- HELPERS ----------

function formatPrice(amount) {
  return "₦" + Math.round(amount).toLocaleString("en-NG");
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Each section gets its own colour, fading from orange to light peach
const FROM = [253, 186, 116]; // orange
const TO = [255, 241, 230]; // light peach

function sectionColor(index, total) {
  const t = total <= 1 ? 0 : index / (total - 1);
  const rgb = FROM.map((start, i) => Math.round(start + (TO[i] - start) * t));
  return `rgb(${rgb.join(",")})`;
}

// ---------- 1. HERO CAROUSEL (3 slides) ----------

const slides = [
  {
    tag: "Mega Deals",
    title: "Big Savings on Home Appliances",
    text: "Refrigerators, freezers and more at prices you will love.",
    button: "Shop Refrigerators",
    target: "cat-refrigerators",
    image: hero1,
  },
  {
    tag: "New Arrivals",
    title: "Latest Phones & Laptops",
    text: "Stay connected and productive with the newest gadgets.",
    button: "Shop Phones",
    target: "cat-phones",
    image: hero2,
  },
  {
    tag: "Stay Powered",
    title: "Never Sit in the Dark Again",
    text: "Inverters, solar panels and generators for your home.",
    button: "Shop Power & Solar",
    target: "cat-power",
    image: hero3,
  },
];
function HeroCarousel() {
  const [index, setIndex] = useState(0);

  // moves to the next slide every 5 seconds (the timer restarts when you click)
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [index]);

  const prev = () => setIndex((index - 1 + slides.length) % slides.length);
  const next = () => setIndex((index + 1) % slides.length);

  return (
    <section className="relative overflow-hidden">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s) => (
          <div
            key={s.title}
            className="relative min-w-full bg-cover bg-center text-white"
            style={{ backgroundImage: `url(${s.image})` }}
          >
            {/* dark layer so the text is easy to read */}
            <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/40 to-transparent"></div>

            <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-32">
              <div className="max-w-xl text-center md:text-left">
                <span className="inline-block rounded-full bg-orange-500 px-4 py-1 text-sm font-semibold">
                  {s.tag}
                </span>
                <h1 className="mt-4 text-3xl font-extrabold md:text-5xl">{s.title}</h1>
                <p className="mt-3 text-lg opacity-90">{s.text}</p>
                <button
                  onClick={() => scrollToSection(s.target)}
                  className="mt-6 rounded-full bg-white px-8 py-3 font-semibold text-orange-600 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {s.button}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-white/70 text-xl shadow transition hover:scale-110 hover:bg-white sm:block"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full bg-white/70 text-xl shadow transition hover:scale-110 hover:bg-white sm:block"
      >
        ›
      </button>

      {/* dots */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((s, i) => (
          <button
            key={s.title}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 rounded-full bg-white transition-all duration-300 ${
              i === index ? "w-8" : "w-2.5 opacity-60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

// ---------- 2. CATEGORY BAR (like a navbar) ----------

function CategoryBar({ active }) {
  return (
    <nav className="sticky top-0 z-30 bg-white/95 shadow backdrop-blur">
      <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3">
        {shopCategories.map((c) => (
          <button
            key={c.id}
            onClick={() => scrollToSection(`cat-${c.id}`)}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-300 hover:-translate-y-0.5 ${
              active === c.id
                ? "border-orange-500 bg-orange-500 text-white"
                : "border-orange-200 bg-white text-gray-700 hover:bg-orange-100"
            }`}
          >
            <span>{c.icon}</span>
            {c.name}
          </button>
        ))}
      </div>
    </nav>
  );
}

// ---------- 3. PRODUCT CARD ----------

function ProductCard({ product, icon }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);

  // the product photo if you added one, otherwise a peach picture with an emoji
  const image = getShopImage(product.name) || placeholderImage(icon);
  const item = { ...product, image };

  function handleAdd() {
    addToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="group flex flex-col rounded-2xl bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:ring-2 hover:ring-orange-300">
      <div className="relative h-44 overflow-hidden rounded-xl bg-orange-50">
        <img
          src={image}
          alt={product.name}
          className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-110 group-hover:rotate-1"
        />

        <button
          onClick={() => toggleWishlist(item)}
          title="Save to wishlist"
          className={`absolute right-2 top-2 h-8 w-8 rounded-full border bg-white text-lg transition duration-200 hover:scale-125 active:scale-90 ${
            isInWishlist(product.id) ? "text-red-500" : "text-gray-400 hover:text-red-500"
          }`}
        >
          {isInWishlist(product.id) ? "♥" : "♡"}
        </button>
      </div>

      <h3 className="mt-3 min-h-10 text-sm font-semibold line-clamp-2">{product.name}</h3>
      <p className="mt-1 font-bold text-orange-600">{formatPrice(product.price)}</p>

      <button
        onClick={handleAdd}
        className={`mt-3 w-full rounded-lg py-2 text-sm font-semibold text-white transition duration-300 group-hover:shadow-lg ${
          added ? "bg-green-600" : "bg-orange-500 hover:bg-orange-600"
        }`}
      >
        {added ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  );
}

// ---------- 4. THE SHOP PAGE ----------

function Shop() {
  const [active, setActive] = useState(shopCategories[0].id);

  // highlights the category button of the section you are currently reading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id.replace("cat-", ""));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    shopCategories.forEach((c) => {
      const el = document.getElementById(`cat-${c.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <HeroCarousel />
      <CategoryBar active={active} />

      {shopCategories.map((cat, i) => (
        <section
          key={cat.id}
          id={`cat-${cat.id}`}
          className="scroll-mt-16 px-4 py-12"
          style={{ backgroundColor: sectionColor(i, shopCategories.length) }}
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="text-3xl">{cat.icon}</span>
              <h2 className="text-2xl font-bold text-orange-950">{cat.name}</h2>
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-orange-700">
                {cat.items.length} items
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {cat.items.map((p) => (
                <ProductCard key={p.id} product={p} icon={cat.icon} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export default Shop;