
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import {
    FaArrowRight,
    FaCalendarAlt,
    FaBuilding,
    FaUsers,
    FaSignInAlt
} from 'react-icons/fa'

let Login = () => {

    let navigate = useNavigate()
    let { login } = useAuth()

    let [formData, setFormData] = useState({
        email: '',
        password: ''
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

            let response = await login(formData)

            if (response.token && response.user) {

                toast.success(response.message || 'Login successful!')

                if (response.user.role === 'admin') {
                    navigate('/admin/dashboard')
                } else if (response.user.role === 'exhibitor') {
                    navigate('/exhibitor/dashboard')
                } else if (response.user.role === 'attendee') {
                    navigate('/attendee/dashboard')
                } else {
                    toast.error('Invalid user role.')
                }

            } else {
                toast.error('Invalid login response from server.')
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Login failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    let inputClass = "w-full h-16 bg-[#0B1427] border border-slate-700 rounded-xl px-6 text-white placeholder:text-slate-500 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition"

    return (
        <main className="min-h-screen bg-[#080F20] text-white relative overflow-hidden">

            {/* Background Effects */}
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
                            WELCOME BACK
                        </span>

                        <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold leading-[1.2] mb-9">

                            Connect.
                            <br />

                            Discover.
                            <br />

                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                Experience.
                            </span>

                        </h1>

                        <p className="text-slate-400 text-lg xl:text-xl leading-9 max-w-xl">
                            Your exhibition journey continues here.
                            Sign in to manage your events, discover
                            opportunities and stay connected with
                            the EventSphere community.
                        </p>

                        {/* Benefits */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-14">

                            <div className="border-t border-white/10 pt-6">

                                <FaCalendarAlt className="text-2xl text-cyan-400 mb-4" />

                                <h3 className="font-bold mb-2">
                                    Discover Events
                                </h3>

                                <p className="text-sm text-slate-500 leading-6">
                                    Explore upcoming exhibitions.
                                </p>

                            </div>

                            <div className="border-t border-white/10 pt-6">

                                <FaBuilding className="text-2xl text-cyan-400 mb-4" />

                                <h3 className="font-bold mb-2">
                                    Manage Business
                                </h3>

                                <p className="text-sm text-slate-500 leading-6">
                                    Manage your exhibition activities.
                                </p>

                            </div>

                            <div className="border-t border-white/10 pt-6">

                                <FaUsers className="text-2xl text-cyan-400 mb-4" />

                                <h3 className="font-bold mb-2">
                                    Stay Connected
                                </h3>

                                <p className="text-sm text-slate-500 leading-6">
                                    Connect with the community.
                                </p>

                            </div>

                        </div>

                    </section>

                    {/* Right Section - Login Form */}
                    <section className="w-full">

                        <div className="bg-[#111D35] border border-white/10 rounded-3xl p-8 sm:p-12 xl:p-14 shadow-2xl">

                            <div className="mb-12">

                                <div className="w-16 h-16 rounded-2xl bg-blue-500/15 border border-blue-400/20 flex items-center justify-center mb-8">

                                    <FaSignInAlt className="text-2xl text-cyan-400" />

                                </div>

                                <h2 className="text-3xl sm:text-4xl font-bold mb-5">
                                    Welcome Back
                                </h2>

                                <p className="text-slate-400 leading-8">
                                    Enter your account details to access your dashboard.
                                </p>

                            </div>

                            <form onSubmit={handleSubmit} className="space-y-9">

                                {/* Email */}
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

                                {/* Password */}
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
                                        placeholder="Enter your password"
                                        className={inputClass}
                                    />

                                </div>

                                {/* Login Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full h-16 flex items-center justify-center gap-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-600/20 transition duration-300 disabled:opacity-50"
                                >

                                    {loading ? 'Logging In...' : 'Login to Account'}

                                    {!loading && <FaArrowRight />}

                                </button>

                            </form>

                            <div className="border-t border-white/10 mt-12 pt-9 text-center">

                                <p className="text-slate-400">

                                    Don't have an account?{' '}

                                    <Link
                                        to="/register"
                                        className="text-cyan-400 font-bold hover:text-cyan-300 transition"
                                    >
                                        Create Account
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

export default Login
