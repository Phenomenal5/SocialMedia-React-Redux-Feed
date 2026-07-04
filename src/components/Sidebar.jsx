import React from 'react'
import { Home, User, Bell, Settings, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const sidebarLinks = [
  { text: 'Home', icon: Home, link: '/' },
  { text: 'Profile', icon: User, link: '/profile' },
  { text: 'Friends', icon: Users, link: '/friends' },
  { text: 'Notification', icon: Bell, link: '/notification' },
  { text: 'Settings', icon: Settings, link: '/settings' },
]

const Sidebar = ({ open, onNavigate }) => {
  return (
    <aside
      className={`fixed top-14 left-0 z-30 h-[calc(100vh-3.5rem)] w-60 transform border-r border-gray-200 bg-white p-4 transition-transform duration-200 md:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <nav>
        <ul className="flex flex-col gap-1">
          {sidebarLinks.map(({ text, icon, link }) => {
            const Icon = icon
            return (
            <li key={text}>
              <NavLink
                to={link}
                end={link === '/'}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-4 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                <Icon size={20} />
                <span>{text}</span>
              </NavLink>
            </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
