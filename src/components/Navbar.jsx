import React from 'react'
import { Menu, Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Navbar = ({ onMenuClick }) => {
  const { notifications } = useSelector((state) => state)
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <header className="fixed top-0 left-0 z-30 flex h-14 w-full items-center gap-3 border-b border-gray-200 bg-white px-4">
      <button
        onClick={onMenuClick}
        className="rounded-md p-2 hover:bg-gray-100 md:hidden"
        aria-label="Toggle menu"
      >
        <Menu size={22} />
      </button>

      <Link to="/" className="text-xl font-bold tracking-tight text-blue-600">
        Social<span className="text-gray-900">Media</span>
      </Link>

      <div className="ml-auto flex items-center gap-2">
        <Link
          to="/notification"
          className="relative rounded-full p-2 text-gray-600 hover:bg-gray-100"
          aria-label="Notifications"
        >
          <Bell size={22} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </Link>

        <Link
          to="/profile"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600 hover:ring-2 hover:ring-blue-300"
          aria-label="Profile"
        >
          A
        </Link>
      </div>
    </header>
  )
}

export default Navbar
