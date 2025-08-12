import Link from 'next/link'
import { getBlogById, getAllBlogIds } from '@/data/blogs'

export default function BlogDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const blog = getBlogById(decodeURIComponent(id))

  if (!blog) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="pt-20 pb-12 px-4 sm:px-8">
          <div className="max-w-3xl mx-auto text-gray-300">
            <Link href="/blogs" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-6">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to blogs
            </Link>
            <h1 className="text-2xl font-semibold">Blog not found</h1>
            <p className="text-gray-500 mt-2">The blog you are looking for does not exist.</p>
          </div>
        </div>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="pt-20 pb-12 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blogs"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-6"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to blogs
          </Link>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-bold text-white">{blog.title}</h1>

          {/* Meta */}
          <div className="flex items-center gap-4 text-sm text-gray-400 mt-3">
            <span>{formatDate(blog.publishDate)}</span>
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {blog.readTime}
            </span>
          </div>

          {/* Hashtags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {blog.hashtags.map((tag) => (
              <span key={tag} className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                #{tag}
              </span>
            ))}
          </div>

          {/* Image */}
          {blog.image && (
            <div className="mt-6 h-56 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center overflow-hidden rounded-lg">
              <img src={blog.image} alt={blog.title} className="w-24 h-24 object-contain" />
            </div>
          )}

          {/* Content */}
          <div className="mt-8 prose prose-invert prose-pre:bg-gray-900">
            <p className="text-gray-300 leading-7 whitespace-pre-line">{blog.content}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function generateStaticParams() {
  return getAllBlogIds().map((id) => ({ id }))
}


