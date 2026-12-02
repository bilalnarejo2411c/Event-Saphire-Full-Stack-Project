import { Link } from 'react-router-dom'
import { FaCalendarAlt, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa'

let ExpoCard = ({ expo }) => {
  const name = expo.expoName || expo.title || expo.name || 'Untitled Expo'
  const status = expo.status || 'Upcoming'
  const startDate = expo.startDate
    ? new Date(expo.startDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'TBA'
  const location = [expo.venue, expo.city].filter(Boolean).join(', ') || expo.location || 'Location TBA'

  const statusStyles = {
    Upcoming: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    Ongoing: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    Completed: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
    Cancelled: 'bg-red-500/15 text-red-300 border-red-500/30',
  }

  return (
    <article className="group relative bg-[#14213A] border border-white/5 rounded-2xl overflow-hidden hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        {expo.image ? (
          <img
            src={expo.image.startsWith('http') ? expo.image : `http://localhost:3000${expo.image}`}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-900 flex items-center justify-center">
            <span className="text-2xl font-bold text-white/80 tracking-tight">
              EventSphere
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#14213A] via-transparent to-transparent opacity-80" />

        <span
          className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full border ${
            statusStyles[status] || statusStyles.Upcoming
          }`}
        >
          {status}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        {expo.category && (
          <p className="text-xs font-medium text-cyan-400/80 tracking-wider uppercase mb-2">
            {expo.category}
          </p>
        )}

        <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-cyan-300 transition-colors">
          {name}
        </h3>

        <p className="text-slate-400 text-sm leading-relaxed mb-5 line-clamp-2">
          {expo.description || 'Discover this exciting exhibition and explore new opportunities.'}
        </p>

        <div className="space-y-2.5 text-sm text-slate-400 mb-6">
          <p className="flex items-center gap-2.5">
            <FaCalendarAlt className="text-cyan-500/80 shrink-0" size={13} />
            {startDate}
          </p>
          <p className="flex items-center gap-2.5">
            <FaMapMarkerAlt className="text-cyan-500/80 shrink-0" size={13} />
            <span className="truncate">{location}</span>
          </p>
        </div>

        <Link
          to={`/expos/${expo._id}`}
          className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold bg-white/5 border border-white/10 text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 hover:border-transparent transition-all duration-300 group/btn"
        >
          View Details
          <FaArrowRight className="text-xs group-hover/btn:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </article>
  )
}

export default ExpoCard
