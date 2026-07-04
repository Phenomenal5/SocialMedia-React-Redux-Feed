import React from 'react'
import { useSelector } from 'react-redux'
import { UserPlus } from 'lucide-react'

const FriendsList = () => {
  const { users } = useSelector((state) => state)

  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">Friends</h1>
      <div className="flex flex-col gap-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg font-semibold text-blue-600">
              {(user.name || user.username || 'U').charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{user.name || user.username}</p>
              {user.bio && (
                <p className="truncate text-sm text-gray-500">{user.bio}</p>
              )}
            </div>
            <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
              <UserPlus size={16} />
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FriendsList
