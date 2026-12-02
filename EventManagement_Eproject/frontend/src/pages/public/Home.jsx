
import { Link } from 'react-router-dom'
import {
    FaCalendarAlt,
    FaBuilding,
    FaUsers,
    FaTicketAlt,
    FaArrowRight
} from 'react-icons/fa'

let Home = () => {

    return (
        <div className="bg-[#080F20] text-white overflow-hidden">

            {/* Hero Section */}
            <section className="relative">

                <div className="absolute top-10 right-0 w-96 h-96 bg-blue-600/20 blur-[140px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 blur-[120px] rounded-full"></div>

                <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-28 lg:py-36 grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-24 items-center">

                    {/* Hero Content */}
                    <div className="max-w-xl">

                        <span className="inline-flex items-center gap-3 bg-blue-500/10 border border-blue-400/20 rounded-full px-6 py-3 text-sm text-cyan-300 font-semibold tracking-wider mb-10">
                            <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                            THE FUTURE OF EXHIBITIONS
                        </span>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.2] tracking-tight mb-9">
                            Discover.
                            <br />
                            Connect.
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                Experience.
                            </span>
                        </h1>

                        <p className="text-slate-400 text-lg leading-9 mb-12">
                            Where industries meet opportunities. Explore
                            extraordinary exhibitions, connect with innovative
                            businesses and experience the future of trade shows
                            with EventSphere.
                        </p>

                        <div className="flex flex-wrap gap-6">

                            <Link
                                to="/expos"
                                className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 px-9 py-5 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition duration-300"
                            >
                                Explore Expos
                                <FaArrowRight />
                            </Link>

                            <Link
                                to="/register"
                                className="border border-slate-600 hover:border-cyan-400 hover:bg-white/5 px-9 py-5 rounded-xl font-bold transition duration-300"
                            >
                                Join EventSphere
                            </Link>

                        </div>

                        <div className="grid grid-cols-3 gap-8 mt-20 pt-10 border-t border-white/10">

                            <div>
                                <h3 className="text-3xl font-bold">01</h3>
                                <p className="text-slate-500 text-sm mt-3 leading-6">Discover Events</p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold">02</h3>
                                <p className="text-slate-500 text-sm mt-3 leading-6">Connect Businesses</p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold">03</h3>
                                <p className="text-slate-500 text-sm mt-3 leading-6">Create Opportunities</p>
                            </div>

                        </div>
                    </div>

                    {/* Hero Feature Panel */}
                    <div className="bg-[#111D35] border border-white/10 rounded-3xl p-7 sm:p-10 lg:p-12 shadow-2xl">

                        <div className="flex justify-between items-center mb-12">

                            <div>
                                <p className="text-slate-400 text-sm tracking-widest">
                                    WELCOME TO
                                </p>

                                <h2 className="text-3xl font-bold mt-3">
                                    EventSphere
                                </h2>
                            </div>

                            <div className="bg-blue-500/15 border border-blue-400/20 p-4 rounded-2xl">
                                <FaArrowRight className="text-cyan-400 text-xl" />
                            </div>

                        </div>

                        <div className="grid grid-cols-2 gap-6">

                            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-7 sm:p-9 min-h-52 flex flex-col justify-between">
                                <FaCalendarAlt className="text-4xl text-blue-100" />

                                <div>
                                    <h3 className="text-2xl font-bold">Expos</h3>
                                    <p className="text-blue-100 mt-3">Discover Events</p>
                                </div>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl p-7 sm:p-9 min-h-52 flex flex-col justify-between">
                                <FaBuilding className="text-4xl text-cyan-400" />

                                <div>
                                    <h3 className="text-xl sm:text-2xl font-bold">Exhibitors</h3>
                                    <p className="text-slate-400 mt-3">Explore Businesses</p>
                                </div>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl p-7 sm:p-9 min-h-52 flex flex-col justify-between">
                                <FaUsers className="text-4xl text-cyan-400" />

                                <div>
                                    <h3 className="text-xl sm:text-2xl font-bold">Attendees</h3>
                                    <p className="text-slate-400 mt-3">Connect Together</p>
                                </div>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl p-7 sm:p-9 min-h-52 flex flex-col justify-between">
                                <FaTicketAlt className="text-4xl text-cyan-400" />

                                <div>
                                    <h3 className="text-xl sm:text-2xl font-bold">Bookings</h3>
                                    <p className="text-slate-400 mt-3">Register Online</p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-7">
                            <p className="text-slate-400 text-sm mb-2">
                                ONE PLATFORM
                            </p>
                            <h3 className="text-xl font-bold">
                                Endless Opportunities.
                            </h3>
                        </div>

                    </div>

                </div>
            </section>

            {/* Features Section */}
            <section className="bg-[#0D172B] border-y border-white/5 py-28 lg:py-32">

                <div className="max-w-7xl mx-auto px-6 lg:px-12">

                    <div className="max-w-3xl mx-auto text-center mb-20">

                        <p className="text-cyan-400 font-bold tracking-[4px] text-sm mb-6">
                            WHY EVENTSPHERE
                        </p>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-8">
                            Everything You Need.
                            <span className="text-blue-400"> One Platform.</span>
                        </h2>

                        <p className="text-slate-400 text-lg leading-9">
                            A smarter way to manage exhibitions, grow business
                            connections and create unforgettable trade show experiences.
                        </p>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">

                        <div className="bg-[#14213A] border border-white/5 p-10 lg:p-12 rounded-3xl hover:border-blue-500/50 hover:-translate-y-2 transition duration-300">

                            <div className="w-16 h-16 rounded-2xl bg-blue-500/15 flex items-center justify-center mb-10">
                                <FaCalendarAlt className="text-3xl text-cyan-400" />
                            </div>

                            <h3 className="text-2xl font-bold mb-6">
                                Discover Expos
                            </h3>

                            <p className="text-slate-400 leading-8">
                                Browse upcoming exhibitions, explore event
                                details and register for your favourite expos.
                            </p>

                        </div>

                        <div className="bg-[#14213A] border border-white/5 p-10 lg:p-12 rounded-3xl hover:border-blue-500/50 hover:-translate-y-2 transition duration-300">

                            <div className="w-16 h-16 rounded-2xl bg-blue-500/15 flex items-center justify-center mb-10">
                                <FaBuilding className="text-3xl text-cyan-400" />
                            </div>

                            <h3 className="text-2xl font-bold mb-6">
                                Exhibitor Management
                            </h3>

                            <p className="text-slate-400 leading-8">
                                Businesses can create profiles, apply for
                                expos and manage their booth applications.
                            </p>

                        </div>

                        <div className="bg-[#14213A] border border-white/5 p-10 lg:p-12 rounded-3xl hover:border-blue-500/50 hover:-translate-y-2 transition duration-300">

                            <div className="w-16 h-16 rounded-2xl bg-blue-500/15 flex items-center justify-center mb-10">
                                <FaUsers className="text-3xl text-cyan-400" />
                            </div>

                            <h3 className="text-2xl font-bold mb-6">
                                Connect & Network
                            </h3>

                            <p className="text-slate-400 leading-8">
                                Attend sessions, discover speakers and
                                connect with exhibitors and other attendees.
                            </p>

                        </div>

                    </div>

                </div>
            </section>

            {/* Call To Action */}
            <section className="relative py-28 lg:py-36 overflow-hidden">

                <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700"></div>

                <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-400/20 blur-[120px] rounded-full"></div>

                <div className="relative max-w-4xl mx-auto px-6 text-center">

                    <p className="text-cyan-300 font-bold tracking-[4px] text-sm mb-8">
                        JOIN OUR COMMUNITY
                    </p>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-9">
                        Be Part of Something Bigger.
                    </h2>

                    <p className="text-blue-100 text-lg leading-9 max-w-2xl mx-auto mb-12">
                        Join EventSphere and become part of a growing
                        community of exhibitors, organizers and attendees.
                    </p>

                    <Link
                        to="/register"
                        className="inline-flex items-center gap-4 bg-white text-blue-900 px-10 py-5 rounded-xl font-bold hover:bg-cyan-100 transition duration-300 shadow-xl"
                    >
                        Get Started
                        <FaArrowRight />
                    </Link>

                </div>

            </section>

        </div>
    )
}

export default Home
