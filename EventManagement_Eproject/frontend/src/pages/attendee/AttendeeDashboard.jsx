import {
  FaCalendarAlt,
  FaTicketAlt,
  FaBookmark,
  FaBell,
  FaArrowRight,
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

let AttendeeDashboard = () => {
  const cards = [
    {
      title: 'My Registrations',
      desc: 'View expos you have registered for',
      icon: FaTicketAlt,
      color: 'from-blue-600 to-cyan-500',
    },
    {
      title: 'Bookmarked Expos',
      desc: 'Quick access to saved exhibitions',
      icon: FaBookmark,
      color: 'from-violet-600 to-purple-500',
    },
    {
      title: 'Upcoming Sessions',
      desc: 'Sessions and talks on your schedule',
      icon: FaCalendarAlt,
      color: 'from-emerald-600 to-teal-500',
    },
    {
      title: 'Notifications',
      desc: 'Latest updates and event alerts',
      icon: FaBell,
      color: 'from-orange-600 to-amber-500',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-950 via-blue-900 to-cyan-900 border border-white/5 p-7 lg:p-9">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 blur-[100px] rounded-full" />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-cyan-300 text-sm font-medium mb-2">
              Attendee Portal
            </p>
            <h1 className="text-2xl lg:text-3xl font-bold text-white mb-3">
              Your Event Hub
            </h1>
            <p className="text-blue-100/70 text-sm max-w-lg">
              Track registrations, bookmarked expos and upcoming sessions all in
              one place.
            </p>
          </div>
          <Link
            to="/expos"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white text-blue-900 hover:bg-cyan-50 transition shrink-0"
          >
            Browse Expos
            <FaArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {cards.map((card) => (
          <div
            key={card.title}
            className="group bg-[#14213A] border border-white/5 rounded-2xl p-6 hover:border-cyan-500/30 hover:-translate-y-0.5 transition duration-300 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-5">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}
              >
                <card.icon className="text-white" size={18} />
              </div>
              <FaArrowRight
                className="text-slate-600 group-hover:text-cyan-400 transition"
                size={14}
              />
            </div>
            <h3 className="font-semibold text-white mb-1">{card.title}</h3>
            <p className="text-slate-400 text-sm">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AttendeeDashboard
