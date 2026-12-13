import { Link } from 'react-router-dom'
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaWhatsapp,
  FaTiktok,
} from 'react-icons/fa6'


function FooterSection({ title, links }) {
 
const socials = [
  { name: 'Facebook', url: 'https://facebook.com/yourpage', Icon: FaFacebookF },
  { name: 'Instagram', url: 'https://instagram.com/yourpage', Icon: FaInstagram },
  { name: 'X', url: 'https://x.com/yourpage', Icon: FaXTwitter },
  { name: 'TikTok', url: 'https://tiktok.com/@yourpage', Icon: FaTiktok },
  // For WhatsApp use your country code and number, with no + or spaces:
  { name: 'WhatsApp', url: 'https://wa.me/234XXXXXXXXXX', Icon: FaWhatsapp },
]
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


const socials = [
  { name: 'Facebook', url: 'https://facebook.com/yourpage', Icon: FaFacebookF },
  { name: 'Instagram', url: 'https://instagram.com/yourpage', Icon: FaInstagram },
  { name: 'X', url: 'https://x.com/yourpage', Icon: FaXTwitter },
  { name: 'TikTok', url: 'https://tiktok.com/@yourpage', Icon: FaTiktok },
  { name: 'WhatsApp', url: 'https://wa.me/2347086855709', Icon: FaWhatsapp },
]
const aboutLinks = [
  { label: 'About', to: 'about' },
  { label: 'Shop', to: '/shop' },
  { label: 'Cart', to: '/cart' },
  { label: 'Blog', to: '/blog' },
]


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
      <div className="maw-w-7xl mx-auto px-6 py-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* ⭐ NEW BRAND ROW: logo on the left, social icons on the right.
    flex-col = stacked on phones.
    md:flex-row md:justify-between = side by side from tablet size up. */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-8 border-b border-zinc-600 block flex-col md:flex-row md:items-center md:justify-between gap-6 ">
          {/* LOGO + NAME */}
          <Link to="/" className="flex items-center gap-3">
            {/* If you have no logo image, delete this <img> line. */}
            <img src="/logo.png" alt="ShopEasy logo" className="h-20 w-80 " />
          </Link>
          {/* SOCIAL ICONS */}
          <div className="flex items-center pt-10 gap-3">
            {/* .map() makes one round button for every item in the socials list */}
            {socials.map(({ name, url, Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="w-8 h-8 rounded-full bg-zinc-600 text-white flex items-center justify-center hover:bg-gray-700"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
     
        {/* COLUMN 3: Make money */}
        <div className="pt-10">
          <FooterSection title="Make money with ShopEasy"  links={sellLinks} />
        </div>

           {/* COLUMN 2: About, and Privacy underneath */}
        <div className="space-y-6 pt-10">
          <FooterSection title="About ShopEasy" links={aboutLinks} />
        </div>


        {/* COLUMN 4: Cities. We write this one by hand because it has
            two small columns inside it (grid-cols-2). */}
        <div className="pt-10">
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