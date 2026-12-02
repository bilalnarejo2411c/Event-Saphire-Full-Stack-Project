import { Link } from 'react-router-dom'
import { FaCalendarAlt, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'

let Footer = () => {
  return (
    <footer className="bg-[#060B18] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                <FaCalendarAlt className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold text-white">
                Event<span className="text-cyan-400">Sphere</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              The premium platform for discovering, managing and experiencing world-class exhibitions and trade shows.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">
              Explore
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-slate-400 hover:text-cyan-400 text-sm transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/expos" className="text-slate-400 hover:text-cyan-400 text-sm transition">
                  Browse Expos
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-cyan-400 text-sm transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-cyan-400 text-sm transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">
              Account
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/login" className="text-slate-400 hover:text-cyan-400 text-sm transition">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-slate-400 hover:text-cyan-400 text-sm transition">
                  Register
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-slate-400 hover:text-cyan-400 text-sm transition">
                  Become an Exhibitor
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm tracking-wider uppercase">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <FaMapMarkerAlt className="text-cyan-400 mt-0.5 shrink-0" />
                <span>Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <FaEnvelope className="text-cyan-400 shrink-0" />
                <a href="mailto:hello@eventsphere.com" className="hover:text-cyan-400 transition">
                  hello@eventsphere.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <FaPhone className="text-cyan-400 shrink-0" />
                <span>+92 300 1234567</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} EventSphere. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-slate-500 text-sm">
            <span className="hover:text-slate-300 cursor-pointer transition">Privacy</span>
            <span className="hover:text-slate-300 cursor-pointer transition">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
