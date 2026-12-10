import { Link } from 'react-router-dom'

// ⭐ PROPS: the words, image and link are NOT written here.
// They are passed in when we use <AdBanner ... />, so the same
// component can make many different banners.
// The "= 'Shop Now'" parts are defaults, used if you don't give a value.
function AdBanner({
  image,
  tag = 'Special offer',
  title,
  text,
  buttonText = 'Shop Now',
  link = '/shop',
  highlight,
}) {
  return (
    <section className="mb-10">

      {/* The banner box.
          bg-green-900 = a dark green that shows if the image is missing.
          bg-cover bg-center = the photo fills the box without stretching.
          style = sets the photo (a single "/" means the public folder).
          overflow-hidden + rounded-2xl = rounded corners. */}
      <div
        className="relative overflow-hidden rounded-2xl bg-green-900 bg-cover  bg-center text-white"
        style={{ backgroundImage: image ? `url('${image}')` : undefined }}
      >
        {/* OVERLAY: a see-through dark layer so the text is easy to read.
            Change 60 to a smaller number for a lighter photo. */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* CONTENT: "relative" lifts it above the overlay.
            ⭐ RESPONSIVE:
            phones = stacked and centered (flex-col, text-center)
            tablets and up (md:) = text on the left, big offer on the right */}
        <div className="relative px-6 py-8 md:px-12 md:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-center md:text-left">

          {/* LEFT SIDE: badge, headline, text and button */}
          <div className="max-w-xl">
            <span className="inline-block bg-yellow-400 text-gray-900 text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full">
              {tag}
            </span>

            <h2 className="mt-3 text-2xl md:text-4xl font-bold">{title}</h2>

            <p className="mt-2 text-sm md:text-base text-gray-200">{text}</p>

            <Link
              to={link}
              className="inline-block mt-5 bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-300"
            >
              {buttonText}
            </Link>
          </div>

          {/* RIGHT SIDE: the big offer text.
              {highlight && (...)} means: only show this if a highlight was given. */}
          {highlight && (
            <p className="text-4xl md:text-6xl font-extrabold text-yellow-400 md:text-right">
              {highlight}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default AdBanner