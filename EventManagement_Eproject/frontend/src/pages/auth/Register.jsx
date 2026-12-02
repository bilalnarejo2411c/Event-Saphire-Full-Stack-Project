
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import {
    FaArrowRight,
    FaCalendarAlt,
    FaBuilding,
    FaUsers,
    FaUserPlus
} from 'react-icons/fa'

let Register = () => {

    let navigate = useNavigate()
    let { register } = useAuth()

    let [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'attendee'
    })

    let [loading, setLoading] = useState(false)

    let handleChange = (e) => {
        let { name, value } = e.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

    let handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)

            let response = await register(formData)

            toast.success(response.message || 'Registration successful!')
            navigate('/login')

        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Registration failed.'
            )
        } finally {
            setLoading(false)
        }
    }

    let inputClass = "w-full h-16 bg-[#0B1427] border border-slate-700 rounded-xl px-6 text-white placeholder:text-slate-500 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition"

    return (
        <main className="min-h-screen bg-[#080F20] text-white relative overflow-hidden">

            <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-blue-600/10 blur-[150px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-cyan-500/10 blur-[140px] rounded-full"></div>

            <div className="relative max-w-[1500px] mx-auto min-h-screen px-6 sm:px-10 lg:px-16 py-16 lg:py-20 flex items-center">

                <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-28 items-center">

                    {/* Left Section */}
                    <section className="max-w-2xl">

                        <Link to="/" className="inline-flex items-center gap-3 mb-16">
                            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                                <FaCalendarAlt className="text-xl text-white" />
                            </div>

                            <span className="text-2xl font-extrabold">
                                Event<span className="text-cyan-400">Sphere</span>
                            </span>
                        </Link>

                        <span className="inline-block bg-blue-500/10 border border-blue-400/20 text-cyan-300 rounded-full px-5 py-3 text-sm font-semibold tracking-widest mb-9">
                            JOIN OUR COMMUNITY
                        </span>

                        <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold leading-[1.2] mb-9">
                            Your Next
                            <br />
                            Opportunity
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                Starts Here.
                            </span>
                        </h1>

                        <p className="text-slate-400 text-lg xl:text-xl leading-9 max-w-xl">
                            Become part of a connected exhibition community.
                            Discover events, meet businesses and create
                            opportunities with EventSphere.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-14">

                            <div className="border-t border-white/10 pt-6">
                                <FaCalendarAlt className="text-2xl text-cyan-400 mb-4" />
                                <h3 className="font-bold mb-2">Explore Expos</h3>
                                <p className="text-sm text-slate-500 leading-6">
                                    Discover upcoming exhibitions.
                                </p>
                            </div>

                            <div className="border-t border-white/10 pt-6">
                                <FaBuilding className="text-2xl text-cyan-400 mb-4" />
                                <h3 className="font-bold mb-2">Grow Business</h3>
                                <p className="text-sm text-slate-500 leading-6">
                                    Connect with new opportunities.
                                </p>
                            </div>

                            <div className="border-t border-white/10 pt-6">
                                <FaUsers className="text-2xl text-cyan-400 mb-4" />
                                <h3 className="font-bold mb-2">Build Network</h3>
                                <p className="text-sm text-slate-500 leading-6">
                                    Meet exhibitors and attendees.
                                </p>
                            </div>

                        </div>

                    </section>

                    {/* Registration Form */}
                    <section className="w-full">

                        <div className="bg-[#111D35] border border-white/10 rounded-3xl p-8 sm:p-12 xl:p-14 shadow-2xl">

                            <div className="mb-12">

                                <div className="w-16 h-16 rounded-2xl bg-blue-500/15 border border-blue-400/20 flex items-center justify-center mb-8">
                                    <FaUserPlus className="text-2xl text-cyan-400" />
                                </div>

                                <h2 className="text-3xl sm:text-4xl font-bold mb-5">
                                    Create Your Account
                                </h2>

                                <p className="text-slate-400 leading-8">
                                    Fill in your information to become part of EventSphere.
                                </p>

                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-4">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your full name"
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-4">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your email address"
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-4">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        minLength="6"
                                        placeholder="Create your password"
                                        className={inputClass}
                                    />

                                    <p className="text-slate-500 text-sm mt-3">
                                        Minimum 6 characters required.
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-4">
                                        Register As
                                    </label>

                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className={inputClass}
                                    >
                                        <option value="attendee">Attendee</option>
                                        <option value="exhibitor">Exhibitor</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full h-16 flex items-center justify-center gap-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-600/20 transition duration-300 disabled:opacity-50"
                                >
                                    {loading ? 'Creating Account...' : 'Create Account'}

                                    {!loading && <FaArrowRight />}
                                </button>

                            </form>

                            <div className="border-t border-white/10 mt-12 pt-9 text-center">
                                <p className="text-slate-400">
                                    Already have an account?{' '}

                                    <Link
                                        to="/login"
                                        className="text-cyan-400 font-bold hover:text-cyan-300"
                                    >
                                        Login Here
                                    </Link>
                                </p>
                            </div>

                        </div>

                        <p className="text-center text-slate-600 text-sm mt-8">
                            © 2026 EventSphere. All rights reserved.
                        </p>

                    </section>

                </div>

            </div>

        </main>
    )
}

export default Register
