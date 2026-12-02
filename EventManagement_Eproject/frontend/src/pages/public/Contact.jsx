
import { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import api from '../../services/api'
import { toast } from 'react-toastify'

let Contact = () => {

    let [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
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

            let response = await api.post('/contact', formData)

            toast.success(response.data.message || 'Message sent successfully!')

            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            })

        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Unable to send your message.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="bg-slate-50 min-h-screen">

            <section className="bg-blue-950 text-white py-16 text-center">
                <h1 className="text-4xl font-bold mb-4">Contact Us</h1>

                <p className="text-blue-200">
                    Have a question? We would love to hear from you.
                </p>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">

                <div className="space-y-6">

                    <div className="bg-white p-7 rounded-2xl shadow-sm">
                        <FaEnvelope className="text-3xl text-blue-700 mb-4" />
                        <h3 className="font-bold text-xl mb-2">Email Us</h3>
                        <p className="text-slate-500">info@eventsphere.com</p>
                    </div>

                    <div className="bg-white p-7 rounded-2xl shadow-sm">
                        <FaPhone className="text-3xl text-blue-700 mb-4" />
                        <h3 className="font-bold text-xl mb-2">Call Us</h3>
                        <p className="text-slate-500">+92 300 1234567</p>
                    </div>

                    <div className="bg-white p-7 rounded-2xl shadow-sm">
                        <FaMapMarkerAlt className="text-3xl text-blue-700 mb-4" />
                        <h3 className="font-bold text-xl mb-2">Location</h3>
                        <p className="text-slate-500">Karachi, Pakistan</p>
                    </div>

                </div>

                <div className="md:col-span-2 bg-white p-8 md:p-10 rounded-2xl shadow-sm">

                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                        Send Us a Message
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block font-medium mb-2">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-700"
                                    placeholder="Enter your name"
                                />
                            </div>

                            <div>
                                <label className="block font-medium mb-2">
                                    Your Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-700"
                                    placeholder="Enter your email"
                                />
                            </div>

                        </div>

                        <div>
                            <label className="block font-medium mb-2">
                                Subject
                            </label>

                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-700"
                                placeholder="Enter subject"
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-2">
                                Message
                            </label>

                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-700 resize-none"
                                placeholder="Write your message..."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition disabled:opacity-50"
                        >
                            {loading ? 'Sending...' : 'Send Message'}
                        </button>

                    </form>

                </div>

            </section>

        </div>
    )
}

export default Contact
