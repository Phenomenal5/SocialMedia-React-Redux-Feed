import { Heart, ThumbsDown, Send } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { likePost, dislikePost, addCommentToPost } from '../redux/action'
import { useState } from 'react'


const PostList = () => {
  const [commentValue, setCommentValue] = useState({})
  const { posts } = useSelector(state => state)
  const dispatch = useDispatch()

  const timeAgo = (timestamp) => {
    const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000)
    if (seconds < 60) return 'Just now'
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`
    const days = Math.floor(hours / 24)
    if (days < 30) return `${days} day${days > 1 ? 's' : ''} ago`
    const months = Math.floor(days / 30)
    if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`
    const years = Math.floor(months / 12)
    return `${years} year${years > 1 ? 's' : ''} ago`
  }

  const handleAddComment = (id) => {
    const commentText = (commentValue[id] || '').trim()
    if (!commentText) return
    dispatch(addCommentToPost(id, { [id]: commentText }))
    setCommentValue({ ...commentValue, [id]: '' })
  }

  if (posts.length === 0) {
    return <p className="mt-6 text-center text-gray-500">No posts yet. Be the first to share!</p>
  }

  return (
    <div className="mt-4 flex flex-col gap-4">
      {posts.map((post) => (
        <article
          key={post.id}
          className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          {/* Header */}
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600">
              {(post.author?.[0] || 'U').toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-semibold">{post.author || 'Anonymous'}</p>
              <p className="text-xs text-gray-400">{timeAgo(post.createdAt)}</p>
            </div>
          </div>

          {/* Content */}
          <p className="whitespace-pre-wrap break-words text-gray-800">{post.content}</p>
          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="mt-3 max-h-96 w-full rounded-xl object-cover"
            />
          )}

          {/* Actions */}
          <div className="mt-4 flex items-center gap-3 border-t border-gray-100 pt-3">
            <button
              onClick={() => dispatch(likePost(post))}
              className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-rose-50 hover:text-rose-500"
            >
              <Heart size={18} />
              {post.likes}
            </button>
            <button
              onClick={() => dispatch(dislikePost(post))}
              className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              <ThumbsDown size={18} />
              {post.dislikes}
            </button>
          </div>

          {/* Comment input */}
          <div className="mt-3 flex items-center gap-2">
            <input
              type="text"
              placeholder="Add a comment..."
              className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              value={commentValue[post.id] || ''}
              onChange={(e) =>
                setCommentValue({ ...commentValue, [post.id]: e.target.value })
              }
              onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post.id)}
            />
            <button
              className="flex items-center justify-center rounded-full bg-blue-600 p-2.5 text-white transition-colors hover:bg-blue-700"
              onClick={() => handleAddComment(post.id)}
              aria-label="Add comment"
            >
              <Send size={16} />
            </button>
          </div>

          {/* Comments */}
          {post.comments?.length > 0 && (
            <div className="mt-3 flex flex-col gap-2">
              {post.comments.map((comment, index) => (
                <div
                  key={index}
                  className="rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-700"
                >
                  {comment[post.id]}
                </div>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  )
}

export default PostList
