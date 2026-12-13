import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import BlogCard from '../components/BlogCard'
import BlogSidebar from '../components/BlogSidebar'
import { posts, categories, formatDate } from '../data/posts'
import { getImage } from '../data/images'

// The photo behind the page title (the picture named blog-1)
const BANNER_IMAGE = getImage('blog-1')

// How many cards to show on each page (the featured post is extra)
const PER_PAGE = 4

// Builds an address like /blog?category=Fashion&page=2
function buildLink({ category, q, page }) {
  const params = new URLSearchParams()
  if (category && category !== 'All') params.set('category', category)
  if (q) params.set('q', q)
  if (page && page > 1) params.set('page', page)
  const text = params.toString()
  return text ? `/blog?${text}` : '/blog'
}

function Blog() {
  // Category, search words and page number all live in the ADDRESS,
  // so links, the sidebar and the Back button all work.
  const [params] = useSearchParams()
  const category = params.get('category') || 'All'
  const q = params.get('q') || ''
  const page = Math.max(1, Number(params.get('page')) || 1)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [category, q, page])

  // Keep only the posts that match the category AND the search words
  const filtered = posts.filter((p) => {
    const matchCategory = category === 'All' || p.category === category
    const matchSearch = (p.title + ' ' + p.summary)
      .toLowerCase()
      .includes(q.toLowerCase())
    return matchCategory && matchSearch
  })

  // The first post is the big featured one. The rest go in the cards.
  const featured = filtered[0]
  const rest = filtered.slice(1)

  const totalPages = Math.max(1, Math.ceil(rest.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = rest.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE
  )

  return (
    <div>
      {/* PAGE BANNER */}
      <section
        className="relative bg-gray-900 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('${BANNER_IMAGE}')` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-6xl mx-auto px-6 py-14 md:py-20 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">The ShopEasy Blog</h1>
          <p className="mt-3 text-gray-200">
            Style tips, tech guides and shopping advice
          </p>
        </div>
      </section>

      {/* TWO COLUMNS: main content and sidebar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid gap-8 lg:grid-cols-[1fr_20rem]">

        <div className="min-w-0">

          {/* CATEGORY TABS */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['All', ...categories].map((tab) => (
              <Link
                key={tab}
                to={buildLink({ category: tab, q })}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold border ${
                  category === tab
                    ? 'bg-green-700 text-white border-green-700'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {tab}
              </Link>
            ))}
          </div>

          {q && (
            <p className="mt-4 text-sm text-gray-600">
              Results for "{q}" ·{' '}
              <Link to={buildLink({ category })} className="text-green-700 underline">
                Clear search
              </Link>
            </p>
          )}

          {filtered.length === 0 && (
            <div className="mt-8 bg-white border rounded-xl p-10 text-center">
              <p className="text-gray-600">No posts found.</p>
              <Link
                to="/blog"
                className="inline-block mt-4 bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800"
              >
                See all posts
              </Link>
            </div>
          )}

          {/* FEATURED POST: first page only */}
          {featured && currentPage === 1 && (
            <article className="mt-6 grid md:grid-cols-2 bg-white border rounded-xl overflow-hidden shadow-sm">
              <Link
                to={`/blog/${featured.slug}`}
                className="block h-56 md:h-full bg-gray-200"
              >
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover"
                />
              </Link>

              <div className="p-6 flex flex-col justify-center">
                <div className="flex gap-2">
                  <span className="bg-yellow-400 text-gray-900 text-xs font-bold uppercase px-2 py-1 rounded-full">
                    Featured
                  </span>
                  <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
                    {featured.category}
                  </span>
                </div>

                <h2 className="mt-3 text-xl md:text-2xl font-bold">
                  <Link to={`/blog/${featured.slug}`} className="hover:text-green-700">
                    {featured.title}
                  </Link>
                </h2>

                <p className="mt-2 text-sm text-gray-600">{featured.summary}</p>

                <p className="mt-3 text-xs text-gray-500">
                  {formatDate(featured.date)} · {featured.readTime} min read
                </p>

                <Link
                  to={`/blog/${featured.slug}`}
                  className="mt-4 self-start bg-green-700 text-white font-semibold px-5 py-2 rounded-lg hover:bg-green-800"
                >
                  Read more
                </Link>
              </div>
            </article>
          )}

          {/* THE CARDS */}
          {pageItems.length > 0 && (
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {pageItems.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2 text-sm">
              {currentPage > 1 ? (
                <Link
                  to={buildLink({ category, q, page: currentPage - 1 })}
                  className="px-3 py-2 border rounded-lg hover:bg-gray-100"
                >
                  ‹ Prev
                </Link>
              ) : (
                <span className="px-3 py-2 border rounded-lg opacity-30">‹ Prev</span>
              )}

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  to={buildLink({ category, q, page: n })}
                  className={`px-3 py-2 border rounded-lg ${
                    n === currentPage
                      ? 'bg-green-700 text-white border-green-700'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  {n}
                </Link>
              ))}

              {currentPage < totalPages ? (
                <Link
                  to={buildLink({ category, q, page: currentPage + 1 })}
                  className="px-3 py-2 border rounded-lg hover:bg-gray-100"
                >
                  Next ›
                </Link>
              ) : (
                <span className="px-3 py-2 border rounded-lg opacity-30">Next ›</span>
              )}
            </div>
          )}
        </div>

        <BlogSidebar />
      </div>
    </div>
  )
}

export default Blog