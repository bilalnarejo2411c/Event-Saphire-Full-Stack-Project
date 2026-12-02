import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  FaCalendarAlt,
  FaTachometerAlt,
  FaBuilding,
  FaSignOutAlt,
  FaUser,
  FaHome,
} from 'react-icons/fa'

let DashboardLayout = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const role = user?.role || 'user'

  const menusByRole = {
    admin: [
      { path: '/admin/dashboard', title: 'Dashboard', icon: FaTachometerAlt },
      { path: '/admin/expos', title: 'Manage Expos', icon: FaCalendarAlt },
    ],
    exhibitor: [
      { path: '/exhibitor/dashboard', title: 'Dashboard', icon: FaTachometerAlt },
    ],
    attendee: [
      { path: '/attendee/dashboard', title: 'Dashboard', icon: FaTachometerAlt },
    ],
  }

  const menus = menusByRole[role] || []

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[#080F20] text-white flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 lg:w-72 bg-[#0B1427] border-r border-white/5 flex flex-col shrink-0">
        {/* Brand */}
        <div className="p-6 border-b border-white/5">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
              <FaCalendarAlt className="text-white" />
            </div>
            <div>
              <p className="font-bold text-white leading-tight">
                Event<span className="text-cyan-400">Sphere</span>
              </p>
              <p className="text-xs text-slate-500 capitalize">{role} Panel</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {menus.map((menu) => (
            <NavLink
              key={menu.path}
              to={menu.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600/20 to-cyan-500/10 text-cyan-300 border border-cyan-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <menu.icon size={16} />
              {menu.title}
            </NavLink>
          ))}

          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition mt-2"
          >
            <FaHome size={16} />
            Back to Website
          </Link>
        </nav>

        {/* User */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-sm font-bold">
              {(user?.name || user?.email || 'U')[0].toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition"
          >
            <FaSignOutAlt size={13} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-[#080F20]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold capitalize text-white">
            {role} Dashboard
          </h2>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <FaUser className="text-cyan-400" size={13} />
            <span className="hidden sm:inline">{user?.name}</span>
          </div>
        </header>

        <main className="flex-1 p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
