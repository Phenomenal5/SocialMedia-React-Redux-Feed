import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { markNotificationsRead } from '../redux/action'
import { Heart, MessageCircle, UserPlus, Bell } from 'lucide-react'

const iconFor = (type) => {
  switch (type) {
    case 'like':
      return <Heart size={18} className="text-rose-500" />
    case 'comment':
      return <MessageCircle size={18} className="text-blue-500" />
    case 'friend':
      return <UserPlus size={18} className="text-green-500" />
    default:
      return <Bell size={18} className="text-gray-500" />
  }
}

const Notifications = () => {
  const { notifications } = useSelector((state) => state)
  const dispatch = useDispatch()

  // Mark all as read when the page is opened
  useEffect(() => {
    dispatch(markNotificationsRead())
  }, [dispatch])

  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">Notifications</h1>
      <div className="flex flex-col gap-2">
        {notifications.length === 0 && (
          <p className="text-gray-500">You're all caught up!</p>
        )}
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex items-center gap-3 rounded-2xl border p-4 shadow-sm ${
              n.read ? 'border-gray-200 bg-white' : 'border-blue-200 bg-blue-50'
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100">
              {iconFor(n.type)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-gray-800">{n.text}</p>
              <p className="text-xs text-gray-400">{n.time}</p>
            </div>
            {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-blue-500" />}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Notifications
