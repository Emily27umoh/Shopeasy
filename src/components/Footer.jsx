import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

// ---------- DATA (edit the text and links here) ----------

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Blog", to: "/blog" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const helpLinks = [
  { label: "My Cart", to: "/cart" },
  { label: "Track Order", to: "/" },
  { label: "Delivery Info", to: "/" },
  { label: "Returns", to: "/" },
  { label: "FAQs", to: "/" },
];

// Replace each "#" with your real social page link
const socials = [
  {
    name: "Facebook",
    href: "#",
    hover: "hover:bg-blue-600",
    path: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z",
  },
  {
    name: "Instagram",
    href: "#",
    hover: "hover:bg-pink-600",
    path: "M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  },
  {
    name: "X",
    href: "#",
    hover: "hover:bg-black",
    path: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z",
  },
  {
    name: "WhatsApp",
    href: "#",
    hover: "hover:bg-green-500",
    path: "M12.04 2a9.93 9.93 0 0 0-8.5 15.1L2 22l5.05-1.32A9.96 9.96 0 1 0 12.04 2zm0 18.1c-1.5 0-2.97-.4-4.25-1.17l-.3-.18-3 .79.8-2.92-.2-.31a8.1 8.1 0 1 1 6.95 3.79zm4.45-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.45-1.36-1.69-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.65.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z",
  },
  {
    name: "YouTube",
    href: "#",
    hover: "hover:bg-red-600",
    path: "M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81zM10 15V9l5.2 3-5.2 3z",
  },
];


function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-linear-to-br from-green-950 via-green-900 to-green-600 text-green-50">
      {/* soft decorative glows */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-500/20 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-lime-400/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-14">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. LOGO + ABOUT + SOCIALS */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              to="/"
              className="inline-block rounded-2xl bg-white p-3 shadow-lg shadow-black/20 transition duration-300 hover:-rotate-2 hover:scale-105"
            >
              <img src={logo} alt="ShopEasy logo" className="h-16 w-auto" />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-green-100/80">
              Quality products, fair prices and fast delivery. Shopping made
              simple, safe and enjoyable.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} title={s.name}
                  className={`group flex h-8 w-8 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 transition duration-300 hover:-translate-y-1.5 hover:scale-110 hover:ring-white/60 hover:shadow-lg hover:shadow-black/30 ${s.hover}`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5 transition duration-300 group-hover:rotate-360"
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* 2. QUICK LINKS */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
              <span className="mt-2 block h-0.5 w-10 rounded bg-green-400"></span>
            </h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="inline-block text-green-100/80 transition duration-300 hover:translate-x-2 hover:text-white"
                  >
                    <span className="mr-2 text-green-400">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. HELP */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Customer Care
              <span className="mt-2 block h-0.5 w-10 rounded bg-green-400"></span>
            </h3>
            <ul className="space-y-3 text-sm">
              {helpLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="inline-block text-green-100/80 transition duration-300 hover:translate-x-2 hover:text-white" >
                    <span className="mr-2 text-green-400">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. CONTACT */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Get In Touch
              <span className="mt-2 block h-0.5 w-10 rounded bg-green-400"></span>
            </h3>
            <ul className="space-y-4 text-sm text-green-100/80">
              <li className="flex items-start gap-3">
                <span className="mt-0.5"></span>
                <span>12 Market Road, Ikeja, Lagos, Nigeria</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5"></span>
                <a href="tel:+2348000000000" className="transition hover:text-white">
                  +234 800 000 0000
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5">✉️</span>
                <a
                  href="mailto:support@shopeasy.com"
                  className="transition hover:text-white"
                >
                  support@shopeasy.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5">🕘</span>
                <span>Mon – Sat: 8am – 7pm</span>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-green-100/70 sm:flex-row">
          <p>© {year} ShopEasy. All rights reserved.</p>

          <div className="flex items-center gap-5">
            <Link to="/" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/" className="transition hover:text-white">
              Terms of Service
            </Link>

            {/* back to top */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              title="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:bg-green-400"
            >
              ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;