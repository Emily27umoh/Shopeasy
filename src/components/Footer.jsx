import { Link } from 'react-router-dom'

// ---------------------------------------------------------
// PART 1: A small reusable piece.
// It shows ONE heading and ONE list of links.
// We will use it many times, with different props each time.
// Props: title = the heading, links = the list of links
// ---------------------------------------------------------
function FooterSection({ title, links }) {
  return (
    <div>
      {/* The heading: white, bold, and in CAPITAL letters (uppercase) */}
      <h3 className="text-white font-bold uppercase text-sm mb-3">{title}</h3>

      <ul className="space-y-2 text-sm">
        {/* .map() makes one <li> for every link in the list */}
        {links.map((link) => (
          <li key={link.label}>
            {/* Link works like <a> but doesn't reload the page.
                "to" is where the link goes. */}
            <Link to={link.to} className="hover:text-white hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---------------------------------------------------------
// PART 2: The information (the data) for each section.
// label = the words shown, to = where the link goes.
// '#' means "goes nowhere yet" (a placeholder).
// When you make a real page, change '#' to its route, like '/about'.
// ---------------------------------------------------------
const helpLinks = [
  { label: 'Chat with us', to: '/contact' },
  { label: 'Help Center', to: '#' },
  { label: 'Contact Us', to: '/contact' },
]

const usefulLinks = [
  { label: 'Service Center', to: '/services' },
  { label: 'How to shop on ShopEasy', to: '/shop' },
  { label: 'Delivery options and timelines', to: '#' },
  { label: 'How to return a product', to: '#' },
  { label: 'Corporate and bulk purchases', to: '#' },
  { label: 'Report a product', to: '#' },
  { label: 'Dispute Resolution Policy', to: '#' },
]

const aboutLinks = [
  { label: 'About us', to: '#' },
  { label: 'Careers', to: '#' },
  { label: 'Terms and Conditions', to: '#' },
  { label: 'Payment Information Guidelines', to: '#' },
  { label: 'Flash Sales', to: '/shop' },
  { label: 'Black Friday', to: '/shop' },
  { label: 'Blog', to: '#' },
]

const privacyLinks = [{ label: 'Privacy Notice', to: '#' }]

const sellLinks = [
  { label: 'Sell on ShopEasy', to: '#' },
  { label: 'Vendor hub', to: '#' },
  { label: 'Join our Affiliate Program', to: '#' },
]

// Just names, so a simple list of words is enough
const cities = ['Lagos', 'Abuja', 'Ibadan', 'Port Harcourt', 'Kano', 'Enugu']

// ---------------------------------------------------------
// PART 3: The Footer itself.
// ---------------------------------------------------------
function Footer() {
  return (
    // The dark gray background. text-gray-300 = light gray text.
    <footer className="bg-zinc-700 text-gray-300">

      {/* This grid makes the columns:
          phones = 1 column, tablets (sm) = 2 columns, laptops (lg) = 4 columns */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

        {/* COLUMN 1: two sections stacked on top of each other.
            space-y-8 puts a gap between them. */}
        <div className="space-y-8">
          <FooterSection title="Need help?" links={helpLinks} />
          <FooterSection title="Useful links" links={usefulLinks} />
        </div>

        {/* COLUMN 2: About, and Privacy underneath */}
        <div className="space-y-8">
          <FooterSection title="About ShopEasy" links={aboutLinks} />
          <FooterSection title="Privacy" links={privacyLinks} />
        </div>

        {/* COLUMN 3: Make money */}
        <div>
          <FooterSection title="Make money with ShopEasy" links={sellLinks} />
        </div>

        {/* COLUMN 4: Cities. We write this one by hand because it has
            two small columns inside it (grid-cols-2). */}
        <div>
          <h3 className="text-white font-bold uppercase text-sm mb-3">
            We deliver to
          </h3>
          <ul className="grid grid-cols-2 gap-y-2 text-sm">
            {cities.map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* The thin bottom bar with the copyright text.
          border-t = a thin line on top of this bar */}
      <div className="border-t border-zinc-600 py-4 text-center text-sm text-gray-400">
        © 2026 ShopEasy. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer