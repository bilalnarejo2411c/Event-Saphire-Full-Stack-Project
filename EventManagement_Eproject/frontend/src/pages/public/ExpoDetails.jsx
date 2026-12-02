import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getExpoById } from '../../services/expoService'
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
  FaTag,
  FaArrowLeft,
  FaBuilding,
} from 'react-icons/fa'

let ExpoDetails = () => {
  const { id } = useParams()
  const [expo, setExpo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchExpo = async () => {
      try {
        const response = await getExpoById(id)
        const expoData = response.expo || response.data || response
        setExpo(expoData)
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load expo details.')
      } finally {
        setLoading(false)
      }
    }
    fetchExpo()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080F20] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-2 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin mb-4" />
        <p className="text-slate-400">Loading expo details...</p>
      </div>
    )
  }

  if (error || !expo) {
    return (
      <div className="min-h-screen bg-[#080F20] flex items-center justify-center px-5">
        <div className="text-center max-w-md">
          <h2 className="text-3xl font-bold text-white mb-3">Expo Not Found</h2>
          <p className="text-slate-400 mb-8">
            {error || 'The requested expo does not exist.'}
          </p>
          <Link
            to="/expos"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
          >
            <FaArrowLeft />
            Back to Expos
          </Link>
        </div>
      </div>
    )
  }

  const name = expo.expoName || expo.title || 'Untitled Expo'
  const startDate = expo.startDate
    ? new Date(expo.startDate).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'TBA'
  const endDate = expo.endDate
    ? new Date(expo.endDate).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : null
  const location = [expo.venue, expo.city].filter(Boolean).join(', ') || 'Location TBA'

  const statusStyles = {
    Upcoming: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    Ongoing: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    Completed: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
    Cancelled: 'bg-red-500/15 text-red-300 border-red-500/30',
  }

  return (
    <div className="min-h-screen bg-[#080F20] text-white">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0">
          {expo.image ? (
            <img
              src={
                expo.image.startsWith('http')
                  ? expo.image
                  : `http://localhost:3000${expo.image}`
              }
              alt={name}
              className="w-full h-full object-cover opacity-30"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-950 via-[#0B1427] to-cyan-950" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080F20] via-[#080F20]/80 to-[#080F20]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">
          <Link
            to="/expos"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 text-sm mb-8 transition"
          >
            <FaArrowLeft size={12} />
            Back to Expos
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${
                statusStyles[expo.status] || statusStyles.Upcoming
              }`}
            >
              {expo.status || 'Upcoming'}
            </span>
            {expo.category && (
              <span className="text-xs font-medium text-cyan-400/80 tracking-wider uppercase flex items-center gap-1.5">
                <FaTag size={10} />
                {expo.category}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl mb-6">
            {name}
          </h1>

          <div className="flex flex-wrap gap-6 text-slate-300 text-sm">
            <p className="flex items-center gap-2">
              <FaCalendarAlt className="text-cyan-400" />
              {startDate}
              {endDate && ` — ${endDate}`}
            </p>
            <p className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-cyan-400" />
              {location}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-[#14213A] border border-white/5 rounded-2xl p-7 lg:p-9">
              <h2 className="text-xl font-bold mb-4">About this Expo</h2>
              <p className="text-slate-400 leading-relaxed whitespace-pre-line">
                {expo.description ||
                  'No description available for this exhibition.'}
              </p>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-5">
            <div className="bg-[#14213A] border border-white/5 rounded-2xl p-6 space-y-5">
              <h3 className="font-semibold text-white">Event Details</h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center shrink-0">
                    <FaCalendarAlt className="text-cyan-400" size={14} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-0.5">Start Date</p>
                    <p className="text-slate-200">{startDate}</p>
                  </div>
                </div>

                {endDate && (
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center shrink-0">
                      <FaClock className="text-cyan-400" size={14} />
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-0.5">End Date</p>
                      <p className="text-slate-200">{endDate}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center shrink-0">
                    <FaMapMarkerAlt className="text-cyan-400" size={14} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs mb-0.5">Venue</p>
                    <p className="text-slate-200">{location}</p>
                  </div>
                </div>

                {expo.category && (
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center shrink-0">
                      <FaBuilding className="text-cyan-400" size={14} />
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-0.5">Category</p>
                      <p className="text-slate-200">{expo.category}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <Link
              to="/register"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/25 hover:brightness-110 transition"
            >
              Register for this Expo
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ExpoDetails
