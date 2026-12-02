import { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa'
import { toast } from 'react-toastify'

let Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields.')
      return
    }
    setLoading(true)
    // Simulated submit — backend contact endpoint optional
    setTimeout(() => {
      toast.success('Message sent successfully! We will get back to you soon.')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setLoading(false)
    }, 800)
  }

  const inputClass =
    'w-full h-13 px-5 rounded-xl bg-[#0B1427] border border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition'

  return (
    <div className="min-h-screen bg-[#080F20] text-white">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/15 blur-[140px] rounded-full" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20 text-center">
          <p className="text-cyan-400 text-sm font-semibold tracking-[3px] uppercase mb-4">
            Get in Touch
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Contact Us
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Have a question or want to partner with us? We’d love to hear from you.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Info Cards */}
          <div className="lg:col-span-2 space-y-5">
            {[
              {
                icon: FaMapMarkerAlt,
                title: 'Location',
                text: 'Karachi, Pakistan',
              },
              {
                icon: FaEnvelope,
                title: 'Email',
                text: 'hello@eventsphere.com',
              },
              {
                icon: FaPhone,
                title: 'Phone',
                text: '+92 300 1234567',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 bg-[#14213A] border border-white/5 rounded-2xl p-5 hover:border-cyan-500/30 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 flex items-center justify-center shrink-0">
                  <item.icon className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-0.5">{item.title}</p>
                  <p className="font-medium text-slate-200">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-[#14213A] border border-white/5 rounded-2xl p-7 lg:p-9 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass}
                    style={{ height: '52px' }}
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                    style={{ height: '52px' }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className={inputClass}
                  style={{ height: '52px' }}
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full px-5 py-4 rounded-xl bg-[#0B1427] border border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/25 hover:brightness-110 transition disabled:opacity-60"
              >
                <FaPaperPlane size={14} />
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
