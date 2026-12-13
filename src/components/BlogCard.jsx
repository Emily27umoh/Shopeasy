import { Link } from 'react-router-dom'
import { formatDate } from '../data/posts'

// ⭐ PROP: post = the one blog post this card shows
function BlogCard({ post }) {
  return (
    <article className="bg-white border rounded-xl overflow-hidden shadow-sm flex flex-col">
      <Link to={`/blog/${post.slug}`} className="block h-44 bg-gray-200">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <span className="self-start bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
          {post.category}
        </span>

        <h3 className="mt-3 font-bold line-clamp-2">
          <Link to={`/blog/${post.slug}`} className="hover:text-green-700">
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm text-gray-600 line-clamp-3">{post.summary}</p>

        <p className="mt-3 text-xs text-gray-500">
          {formatDate(post.date)} · {post.readTime} min read
        </p>

        <Link
          to={`/blog/${post.slug}`}
          className="mt-auto pt-3 text-green-700 font-semibold text-sm hover:underline"
        >
          Read more 
        </Link>
      </div>
    </article>
  )
}

export default BlogCard