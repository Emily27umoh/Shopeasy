import { useState } from 'react'

function Newsletter() {
  // What the person is typing
  const [email, setEmail] = useState('')
  // Has the person subscribed yet?
  const [subscribed, setSubscribed] = useState(false)
  // An error message (empty = no error)
  const [error, setError] = useState('')

  function handleSubmit(e) {
    // Stop the browser from reloading the page
    e.preventDefault()

    const cleanEmail = email.trim()

    // A simple check: a real email needs an @ and a dot
    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setSubscribed(true)
    setEmail('')
  }

  return (
    // ⭐ BACKGROUND IMAGE:
    // style sets the photo from the public folder ('/' means public).
    // bg-cover = fill the whole box. bg-center = keep the middle visible.
    // bg-gray-900 = a dark color that shows if the image is missing.
    <section
      className="relative bg-gray-900 bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/news.jpg')" }}
    >
      {/* ⭐ OVERLAY: a see-through dark layer over the photo so the text is easy to read.
          Change 70 to a smaller number for a lighter photo, or bigger for darker. */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* ⭐ CONTENT: "relative" lifts it above the overlay.
          RESPONSIVE GRID:
          phones = one column (the text, then the form underneath)
          tablets and up (md:) = two columns side by side */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid gap-8 md:grid-cols-2 md:items-center">

        {/* LEFT SIDE: heading and paragraph.
            Centered on phones, left-aligned from tablet up. */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            Join our newsletter
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-200 max-w-md mx-auto md:mx-0">
            Get news about new products, deals and discounts straight to your
            inbox. No spam, and you can leave any time.
          </p>
        </div>

        {/* RIGHT SIDE: the email box and button.
            md:ml-auto pushes it to the right edge on bigger screens. */}
        <div className="w-full max-w-md mx-auto md:mx-0 md:ml-auto">
          {subscribed ? (
            // Thank-you message after subscribing
            <div className="text-center md:text-left">
              <p className="text-lg font-semibold">🎉 Thanks for subscribing!</p>
              <button
                onClick={() => setSubscribed(false)}
                className="mt-2 text-sm underline text-gray-200 hover:text-white"
              >
                Use another email
              </button>
            </div>
          ) : (
            <>
              {/* flex-col = input and button stack on phones.
                  sm:flex-row = side by side from small screens up. */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="flex-1 w-full rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />

                <button
                  type="submit"
                  className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-300"
                >
                  Subscribe
                </button>
              </form>

              {/* Only shows when there is an error */}
              {error && (
                <p className="mt-3 text-sm text-yellow-300">{error}</p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default Newsletter