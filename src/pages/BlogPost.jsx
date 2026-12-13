import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaFacebookF, FaXTwitter, FaWhatsapp } from 'react-icons/fa6'
import BlogCard from '../components/BlogCard'
import BlogSidebar from '../components/BlogSidebar'
import { posts, formatDate } from '../data/posts'

function BlogPost() {
  // useParams reads :slug from the address.
  // For /blog/shop-safely-online, slug is "shop-safely-online"
  const { slug } = useParams()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  const index = posts.findIndex((p) => p.slug === slug)
  const post = posts[index]

  if (!post) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-10">
        <p className="text-red-600">Post not found.</p>
        <Link to="/blog" className="inline-block mt-4 text-green-700 font-semibold hover:underline">
          ← Back to blog
        </Link>
      </div>
    )
  }

  const prev = posts[index - 1]
  const next = posts[index + 1]
  const related = posts.filter((p) => p.slug !== slug).slice(0, 2)

  const pageUrl = window.location.href
  const shareLinks = [
    {
      name: 'Facebook',
      Icon: FaFacebookF,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
    },
    {
      name: 'X',
      Icon: FaXTwitter,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(post.title)}`,
    },
    {
      name: 'WhatsApp',
      Icon: FaWhatsapp,
      url: `https://wa.me/?text=${encodeURIComponent(post.title + ' ' + pageUrl)}`,
    },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid gap-8 lg:grid-cols-[1fr_20rem]">

      <article className="min-w-0">

        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 flex flex-wrap gap-1">
          <Link to="/" className="hover:text-green-700">Home</Link> /
          <Link to="/blog" className="hover:text-green-700">Blog</Link> /
          <Link to={`/blog?category=${post.category}`} className="hover:text-green-700">
            {post.category}
          </Link>
        </p>

        <span className="inline-block mt-4 bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
          {post.category}
        </span>

        <h1 className="mt-3 text-2xl md:text-4xl font-bold">{post.title}</h1>

        <p className="mt-2 text-sm text-gray-500">
          {formatDate(post.date)} · {post.readTime} min read
        </p>

        {/* Cover photo */}
        <div className="mt-6 h-56 md:h-96 rounded-xl overflow-hidden bg-gray-200">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>

        {/* THE ARTICLE: each block is a heading, a tip box or a paragraph */}
        <div className="mt-6">
          {post.content.map((block, i) => {
            if (block.type === 'heading') {
              return (
                <h2 key={i} className="mt-8 text-xl md:text-2xl font-bold">
                  {block.text}
                </h2>
              )
            }
            if (block.type === 'tip') {
              return (
                <div
                  key={i}
                  className="mt-6 border-l-4 border-green-700 bg-green-50 p-4 rounded-r-lg text-gray-700"
                >
                  💡 {block.text}
                </div>
              )
            }
            return (
              <p key={i} className="mt-4 text-gray-700 leading-relaxed">
                {block.text}
              </p>
            )
          })}
        </div>

        {/* SHARE BUTTONS */}
        <div className="mt-8 flex items-center gap-3">
          <span className="text-sm font-semibold">Share:</span>
          {shareLinks.map(({ name, Icon, url }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${name}`}
              title={name}
              className="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-green-700"
            >
              <Icon />
            </a>
          ))}
        </div>

        {/* PREVIOUS / NEXT POST */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link to={`/blog/${prev.slug}`} className="border rounded-xl p-4 hover:bg-gray-50">
              <p className="text-xs text-gray-500">‹ Previous post</p>
              <p className="font-semibold line-clamp-2">{prev.title}</p>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              to={`/blog/${next.slug}`}
              className="border rounded-xl p-4 hover:bg-gray-50 sm:text-right"
            >
              <p className="text-xs text-gray-500">Next post ›</p>
              <p className="font-semibold line-clamp-2">{next.title}</p>
            </Link>
          ) : (
            <div />
          )}
        </div>

        {/* YOU MAY ALSO LIKE */}
        <h2 className="mt-12 text-xl font-bold">You may also like</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {related.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </article>

      <BlogSidebar />
    </div>
  )
}

export default BlogPost