import React from 'react'
import { useSelector } from 'react-redux'
import { Calendar, MapPin, LinkIcon } from 'lucide-react'

const Profile = () => {
  const { posts } = useSelector((state) => state)

  const totalLikes = posts.reduce((sum, p) => sum + (p.likes || 0), 0)
  const totalComments = posts.reduce((sum, p) => sum + (p.comments?.length || 0), 0)

  const stats = [
    { label: 'Posts', value: posts.length },
    { label: 'Likes', value: totalLikes },
    { label: 'Comments', value: totalComments },
  ]

  return (
    <div className="flex flex-col gap-4">
      {/* Cover + avatar */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-500 sm:h-40" />
        <div className="px-5 pb-5">
          <div className="-mt-12 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-3xl font-bold text-blue-600">
            A
          </div>
          <h1 className="mt-3 text-2xl font-bold">Abdullah</h1>
          <p className="text-gray-500">@abdullah</p>
          <p className="mt-2 text-gray-700">
            Frontend developer learning React & Redux. Building a social feed one commit at a time.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
            <span className="flex items-center gap-1"><MapPin size={15} /> Lagos, Nigeria</span>
            <span className="flex items-center gap-1"><LinkIcon size={15} /> github.com/abdullah</span>
            <span className="flex items-center gap-1"><Calendar size={15} /> Joined 2025</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-sm"
          >
            <p className="text-2xl font-bold text-blue-600">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent posts */}
      <div>
        <h2 className="mb-2 text-lg font-semibold">Your posts</h2>
        <div className="flex flex-col gap-3">
          {posts.length === 0 && (
            <p className="text-gray-500">You haven't posted anything yet.</p>
          )}
          {posts.map((post) => (
            <div
              key={post.id}
              className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <p className="whitespace-pre-wrap break-words text-gray-800">{post.content}</p>
              <div className="mt-2 flex gap-4 text-sm text-gray-400">
                <span>{post.likes} likes</span>
                <span>{post.comments?.length || 0} comments</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Profile
