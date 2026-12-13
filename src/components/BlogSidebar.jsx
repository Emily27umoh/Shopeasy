import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { posts, categories } from '../data/posts'
import { getImage } from '../data/images'

function BlogSidebar() {
  const navigate = useNavigate()
  // Reads the part of the address after the ?  (for /blog?q=shoes, q is "shoes")
  const [params] = useSearchParams()
  const [text, setText] = useState(params.get('q') || '')

  function handleSearch(e) {
    e.preventDefault()
    const q = text.trim()
    navigate(q ? `/blog?q=${encodeURIComponent(q)}` : '/blog')
  }

  // Popular posts: copy the list, sort by views (biggest first), keep 3
  const popular = [...posts].sort((a, b) => b.views - a.views).slice(0, 3)

  return (
    <aside className="space-y-6 lg:sticky lg:top-6 self-start">

      {/* BOX 1: Search */}
      <div className="bg-white border rounded-xl p-4">
        <h3 className="font-bold mb-3">Search</h3>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search posts..."
            aria-label="Search posts"
            className="flex-1 min-w-0 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-700"
          />
          <button
            type="submit"
            className="bg-green-700 text-white px-4 rounded-lg text-sm font-semibold hover:bg-green-800"
          >
            Go
          </button>
        </form>
      </div>

      {/* BOX 2: Categories with post counts */}
      <div className="bg-white border rounded-xl p-4">
        <h3 className="font-bold mb-3">Categories</h3>
        <ul className="space-y-2 text-sm">
          {categories.map((cat) => {
            const count = posts.filter((p) => p.category === cat).length
            return (
              <li key={cat}>
                <Link
                  to={`/blog?category=${cat}`}
                  className="flex justify-between hover:text-green-700"
                >
                  <span>{cat}</span>
                  <span className="text-gray-400">({count})</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      {/* BOX 3: Popular posts */}
      <div className="bg-white border rounded-xl p-4">
        <h3 className="font-bold mb-3">Popular posts</h3>
        <ul className="space-y-3">
          {popular.map((post) => (
            <li key={post.slug}>
              <Link to={`/blog/${post.slug}`} className="flex gap-3 group">
                <img
                  src={post.image}
                  alt=""
                  className="w-16 h-16 rounded-lg object-cover bg-gray-200 shrink-0"
                />
                <span className="text-sm font-semibold line-clamp-3 group-hover:text-green-700">
                  {post.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* BOX 4: Mini ad (uses the picture named blog-2) */}
      <div
        className="relative overflow-hidden rounded-xl bg-green-900 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('${getImage('blog-2')}')` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative p-5 text-center">
          <p className="text-xs font-bold uppercase text-yellow-400">Special offer</p>
          <p className="mt-1 text-xl font-bold">Up to 40% off</p>
          <Link to="/shop"
            className="inline-block mt-3 bg-yellow-400 text-gray-900 font-semibold px-5 py-2 rounded-lg hover:bg-yellow-300"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </aside>
  )
}

export default BlogSidebar