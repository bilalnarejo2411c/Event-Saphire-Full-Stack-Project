import { Link } from 'react-router-dom'
import {
  FaCalendarAlt,
  FaBuilding,
  FaUsers,
  FaMicrophone,
  FaArrowRight,
  FaPlus,
} from 'react-icons/fa'

let AdminDashboard = () => {
  const stats = [
    {
      title: 'Total Expos',
      value: '—',
      icon: FaCalendarAlt,
      color: 'from-blue-600 to-cyan-500',
      link: '/admin/expos',
    },
    {
      title: 'Exhibitors',
      value: '—',
      icon: FaBuilding,
      color: 'from-violet-600 to-purple-500',
    },
    {
      title: 'Attendees',
      value: '—',
      icon: FaUsers,
      color: 'from-emerald-600 to-teal-500',
    },
    {
      title: 'Speakers',
      value: '—',
      icon: FaMicrophone,
      color: 'from-orange-600 to-amber-500',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-blue-900 to-cyan-900 border border-white/5 p-7 lg:p-9">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/10 blur-[100px] rounded-full" />
        <div className="relative">
          <p className="text-cyan-300 text-sm font-medium mb-2">Welcome back</p>
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-3">
            Admin Control Center
          </h1>
          <p className="text-blue-100/70 text-sm max-w-lg mb-6">
            Manage exhibitions, monitor registrations and oversee the entire
            EventSphere platform from one place.
          </p>
          <Link
            to="/admin/expos"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white text-blue-900 hover:bg-cyan-50 transition"
          >
            <FaPlus size={12} />
            Manage Expos
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-[#14213A] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition group"
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}
              >
                <stat.icon className="text-white" size={18} />
              </div>
              {stat.link && (
                <Link
                  to={stat.link}
                  className="text-slate-500 hover:text-cyan-400 transition opacity-0 group-hover:opacity-100"
                >
                  <FaArrowRight size={13} />
                </Link>
              )}
            </div>
            <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
            <p className="text-slate-400 text-sm">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-[#14213A] border border-white/5 rounded-2xl p-6 lg:p-8">
        <h2 className="text-lg font-semibold mb-5">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            to="/admin/expos"
            className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">
              <FaCalendarAlt className="text-cyan-400" />
            </div>
            <div>
              <p className="font-medium text-white text-sm">Manage Expos</p>
              <p className="text-xs text-slate-500">Create & edit exhibitions</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
