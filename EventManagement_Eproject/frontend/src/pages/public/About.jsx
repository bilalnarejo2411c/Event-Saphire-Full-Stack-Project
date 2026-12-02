import {
  FaBullseye,
  FaEye,
  FaHandshake,
  FaLightbulb,
  FaUsers,
  FaRocket,
} from 'react-icons/fa'

let About = () => {
  const values = [
    {
      icon: FaBullseye,
      title: 'Our Mission',
      text: 'To revolutionize how exhibitions are discovered, managed and experienced — connecting organizers, exhibitors and attendees on one premium platform.',
    },
    {
      icon: FaEye,
      title: 'Our Vision',
      text: 'To become the leading digital ecosystem for trade shows and exhibitions across the region and beyond.',
    },
    {
      icon: FaHandshake,
      title: 'Partnership',
      text: 'We build lasting relationships with organizers and brands, enabling seamless collaboration and growth.',
    },
    {
      icon: FaLightbulb,
      title: 'Innovation',
      text: 'Constantly evolving our platform with modern tools that make event management effortless and insightful.',
    },
    {
      icon: FaUsers,
      title: 'Community',
      text: 'Creating meaningful connections between attendees, speakers and exhibitors at every event.',
    },
    {
      icon: FaRocket,
      title: 'Excellence',
      text: 'Delivering a polished, reliable experience that reflects the quality of the events themselves.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#080F20] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/15 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-28 text-center">
          <p className="text-cyan-400 text-sm font-semibold tracking-[3px] uppercase mb-4">
            Who We Are
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            About EventSphere
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            EventSphere is a modern exhibition management platform designed to
            bring organizers, exhibitors and attendees together in one seamless
            digital experience.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Building the future of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                exhibitions
              </span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-5">
              Traditional trade shows are powerful — but managing them shouldn’t
              be complicated. EventSphere was built to simplify every step: from
              creating expos and managing booths to registering attendees and
              collecting feedback.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Whether you’re an organizer running multi-day expos, an exhibitor
              showcasing products, or an attendee exploring opportunities — our
              platform is designed for you.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '500+', label: 'Expos Hosted' },
              { value: '10K+', label: 'Attendees' },
              { value: '1.2K+', label: 'Exhibitors' },
              { value: '50+', label: 'Cities' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[#14213A] border border-white/5 rounded-2xl p-6 text-center hover:border-cyan-500/30 transition"
              >
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-1">
                  {stat.value}
                </p>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-white/5 bg-[#0B1427]/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-24">
          <div className="text-center mb-14">
            <p className="text-cyan-400 text-sm font-semibold tracking-[3px] uppercase mb-3">
              What Drives Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((item) => (
              <div
                key={item.title}
                className="bg-[#14213A] border border-white/5 rounded-2xl p-7 hover:border-cyan-500/30 hover:-translate-y-1 transition duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-5">
                  <item.icon className="text-xl text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
