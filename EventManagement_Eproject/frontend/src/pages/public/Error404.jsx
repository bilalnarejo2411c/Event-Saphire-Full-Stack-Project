import { Link } from 'react-router-dom'
import { FaHome, FaArrowLeft } from 'react-icons/fa'

let Error404 = () => {
  return (
    <div className="min-h-screen bg-[#080F20] text-white relative overflow-hidden flex items-center justify-center px-5">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/15 blur-[140px] rounded-full" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="relative text-center max-w-lg">
        <p className="text-8xl sm:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-4 leading-none">
          404
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          Page Not Found
        </h1>
        <p className="text-slate-400 mb-10 leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/25 hover:brightness-110 transition"
          >
            <FaHome />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition"
          >
            <FaArrowLeft />
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default Error404
