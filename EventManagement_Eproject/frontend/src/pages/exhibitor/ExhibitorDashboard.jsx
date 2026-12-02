import {
  FaBuilding,
  FaFileAlt,
  FaStore,
  FaBell,
  FaArrowRight,
} from 'react-icons/fa'

let ExhibitorDashboard = () => {
  const cards = [
    {
      title: 'My Applications',
      desc: 'Track booth applications and their status',
      icon: FaFileAlt,
      color: 'from-blue-600 to-cyan-500',
    },
    {
      title: 'Assigned Booths',
      desc: 'View your allocated booths and floor plans',
      icon: FaStore,
      color: 'from-violet-600 to-purple-500',
    },
    {
      title: 'Company Profile',
      desc: 'Update your exhibitor profile and branding',
      icon: FaBuilding,
      color: 'from-emerald-600 to-teal-500',
    },
    {
      title: 'Notifications',
      desc: 'Stay updated with latest alerts',
      icon: FaBell,
      color: 'from-orange-600 to-amber-500',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-950 via-blue-900 to-cyan-900 border border-white/5 p-7 lg:p-9">
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-400/10 blur-[100px] rounded-full" />
        <div className="relative">
          <p className="text-cyan-300 text-sm font-medium mb-2">Exhibitor Portal</p>
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-3">
            Welcome, Exhibitor
          </h1>
          <p className="text-blue-100/70 text-sm max-w-lg">
            Manage your booth applications, track approvals and showcase your
            brand at upcoming expos.
          </p>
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

      {/* Tip */}
      <div className="bg-[#14213A] border border-dashed border-white/10 rounded-2xl p-6 text-center">
        <p className="text-slate-400 text-sm">
          More exhibitor features (applications, booth selection, profile
          management) will appear here as you interact with expos.
        </p>
      </div>
    </div>
  )
}

export default ExhibitorDashboard
