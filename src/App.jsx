import Layout from './components/Layout'
import FriendsList from './pages/FriendsList'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import Settings from './pages/Settings'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="profile" element={<Profile />} />
            <Route path="friends" element={<FriendsList />} />
            <Route path="notification" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route
            path="*"
            element={
              <div className="flex flex-col items-center justify-center gap-2 py-20 text-center">
                <h2 className="text-4xl font-bold text-blue-600">404</h2>
                <p className="text-gray-500">This page doesn't exist yet.</p>
              </div>
            }
          ></Route>
      </Routes>
    </Router>
  )
}

export default App
