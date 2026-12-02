
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

let DashboardLayout = () => {

    let { user, logout } = useAuth()
    let navigate = useNavigate()

    let role = user?.role

    let dashboardMenus = {
        admin: [
            { title: 'Overview', path: '/admin/dashboard' },
            { title: 'Manage Expos', path: '/admin/expos' },
            { title: 'Exhibitor Applications', path: '/admin/applications' },
            { title: 'Booth Management', path: '/admin/booths' },
            { title: 'Schedule Management', path: '/admin/sessions' },
            { title: 'Speakers', path: '/admin/speakers' },
            { title: 'Attendees', path: '/admin/attendees' },
            { title: 'Feedback', path: '/admin/feedback' },
            { title: 'Reports & Analytics', path: '/admin/reports' }
        ],

        exhibitor: [
            { title: 'Overview', path: '/exhibitor/dashboard' },
            { title: 'Company Profile', path: '/exhibitor/profile' },
            { title: 'Apply for Expo', path: '/exhibitor/apply' },
            { title: 'My Applications', path: '/exhibitor/applications' },
            { title: 'My Booth', path: '/exhibitor/booth' },
            { title: 'Communication', path: '/exhibitor/notifications' }
        ],

        attendee: [
            { title: 'Overview', path: '/attendee/dashboard' },
            { title: 'Browse Expos', path: '/attendee/expos' },
            { title: 'My Registrations', path: '/attendee/registrations' },
            { title: 'Exhibitor Directory', path: '/attendee/exhibitors' },
            { title: 'Event Schedule', path: '/attendee/sessions' },
            { title: 'My Bookmarks', path: '/attendee/bookmarks' },
            { title: 'Reminders', path: '/attendee/notifications' },
            { title: 'Feedback', path: '/attendee/feedback' }
        ]
    }

    let menus = dashboardMenus[role] || []

    let handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">

            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col">

                <div className="p-6 border-b border-slate-700">
                    <h1 className="text-2xl font-bold text-blue-400">
                        EventSphere
                    </h1>

                    <p className="text-slate-400 text-sm mt-2 capitalize">
                        {role} Dashboard
                    </p>
                </div>

                <nav className="flex-1 p-4 space-y-2">

                    {menus.map((menu) => (
                        <NavLink
                            key={menu.path}
                            to={menu.path}
                            end
                            className={({ isActive }) =>
                                `block px-4 py-3 rounded-lg transition ${
                                    isActive
                                        ? 'bg-blue-700 text-white'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                }`
                            }
                        >
                            {menu.title}
                        </NavLink>
                    ))}

                </nav>

                <div className="p-4 border-t border-slate-700">

                    <p className="text-sm text-slate-400 mb-3">
                        {user?.name || user?.email}
                    </p>

                    <button
                        onClick={handleLogout}
                        className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
                    >
                        Logout
                    </button>

                </div>

            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">

                <header className="bg-white shadow-sm px-6 py-5">
                    <h2 className="text-xl font-semibold text-slate-800 capitalize">
                        {role} Panel
                    </h2>
                </header>

                <main className="p-6 md:p-8">
                    <Outlet />
                </main>

            </div>

        </div>
    )
}

export default DashboardLayout
