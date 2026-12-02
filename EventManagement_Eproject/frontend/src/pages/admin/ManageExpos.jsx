import { useEffect, useState } from 'react'
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from 'react-icons/fa'
import { toast } from 'react-toastify'
import {
  getExpos,
  createExpo,
  updateExpo,
  deleteExpo,
} from '../../services/expoService'

let ManageExpos = () => {
  const [expos, setExpos] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
    expoName: '',
    category: 'Technology',
    description: '',
    startDate: '',
    endDate: '',
    venue: '',
    city: '',
    registrationDeadline: '',
    status: 'Upcoming',
    image: null,
  })

  const fetchExpos = async () => {
    try {
      setLoading(true)
      const response = await getExpos()
      setExpos(response.expos || response.data || response || [])
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to fetch expos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchExpos()
  }, [])

  const handleChange = (e) => {
    const { name, value, files } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'image' ? files[0] : value,
    }))
  }

  const resetForm = () => {
    setFormData({
      expoName: '',
      category: 'Technology',
      description: '',
      startDate: '',
      endDate: '',
      venue: '',
      city: '',
      registrationDeadline: '',
      status: 'Upcoming',
      image: null,
    })
    setEditingId(null)
    setShowForm(false)
  }

  const handleAdd = () => {
    resetForm()
    setShowForm(true)
  }

  const handleEdit = (expo) => {
    setFormData({
      expoName: expo.expoName || '',
      category: expo.category || 'Technology',
      description: expo.description || '',
      startDate: expo.startDate ? expo.startDate.slice(0, 10) : '',
      endDate: expo.endDate ? expo.endDate.slice(0, 10) : '',
      venue: expo.venue || '',
      city: expo.city || '',
      registrationDeadline: expo.registrationDeadline
        ? expo.registrationDeadline.slice(0, 10)
        : '',
      status: expo.status || 'Upcoming',
      image: null,
    })
    setEditingId(expo._id)
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      toast.error('End date cannot be earlier than start date')
      return
    }
    try {
      setSaving(true)
      const data = new FormData()
      Object.keys(formData).forEach((key) => {
        if (key === 'image') {
          if (formData.image) data.append('image', formData.image)
        } else if (formData[key] !== '') {
          data.append(key, formData[key])
        }
      })
      if (editingId) {
        await updateExpo(editingId, data)
        toast.success('Expo updated successfully')
      } else {
        await createExpo(data)
        toast.success('Expo created successfully')
      }
      resetForm()
      await fetchExpos()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expo?')) return
    try {
      await deleteExpo(id)
      toast.success('Expo deleted successfully')
      await fetchExpos()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete expo')
    }
  }

  const inputClass =
    'w-full h-12 px-4 rounded-xl bg-[#0B1427] border border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition'
  const labelClass = 'block text-sm font-medium text-slate-400 mb-2'

  const statusStyles = {
    Upcoming: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    Ongoing: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    Completed: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
    Cancelled: 'bg-red-500/15 text-red-300 border-red-500/30',
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Expos</h1>
          <p className="text-slate-400 text-sm mt-1">
            Create, edit and manage all exhibitions
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/20 hover:brightness-110 transition"
        >
          <FaPlus size={13} />
          Add Expo
        </button>
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#14213A] border border-white/10 rounded-2xl shadow-2xl">
            <div className="sticky top-0 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#14213A]">
              <h2 className="text-lg font-semibold text-white">
                {editingId ? 'Edit Expo' : 'Create New Expo'}
              </h2>
              <button
                onClick={resetForm}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Expo Name *</label>
                  <input
                    type="text"
                    name="expoName"
                    value={formData.expoName}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="Enter expo name"
                  />
                </div>
                <div>
                  <label className={labelClass}>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    {[
                      'Technology',
                      'Fashion',
                      'Automobile',
                      'Education',
                      'Food & Beverage',
                      'Other',
                    ].map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B1427] border border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition resize-none"
                    placeholder="Describe the expo..."
                  />
                </div>
                <div>
                  <label className={labelClass}>Start Date *</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>End Date *</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Venue *</label>
                  <input
                    type="text"
                    name="venue"
                    value={formData.venue}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="Venue name"
                  />
                </div>
                <div>
                  <label className={labelClass}>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="City"
                  />
                </div>
                <div>
                  <label className={labelClass}>Registration Deadline</label>
                  <input
                    type="date"
                    name="registrationDeadline"
                    value={formData.registrationDeadline}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {['Upcoming', 'Ongoing', 'Completed', 'Cancelled'].map(
                      (s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Cover Image</label>
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full text-sm text-slate-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600/20 file:text-cyan-300 file:font-medium hover:file:bg-blue-600/30"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:brightness-110 transition disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Update Expo'
                      : 'Create Expo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-10 h-10 border-2 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin mb-3" />
          <p className="text-slate-400 text-sm">Loading expos...</p>
        </div>
      ) : expos.length === 0 ? (
        <div className="text-center py-20 bg-[#14213A] border border-white/5 rounded-2xl">
          <p className="text-slate-400 mb-4">No expos created yet.</p>
          <button
            onClick={handleAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
          >
            <FaPlus size={12} />
            Create First Expo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {expos.map((expo) => (
            <div
              key={expo._id}
              className="bg-[#14213A] border border-white/5 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition"
            >
              <div className="h-40 bg-gradient-to-br from-blue-900 to-cyan-900 relative">
                {expo.image ? (
                  <img
                    src={
                      expo.image.startsWith('http')
                        ? expo.image
                        : `http://localhost:3000${expo.image}`
                    }
                    alt={expo.expoName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/60 font-bold text-xl">
                    EventSphere
                  </div>
                )}
                <span
                  className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full border ${
                    statusStyles[expo.status] || statusStyles.Upcoming
                  }`}
                >
                  {expo.status || 'Upcoming'}
                </span>
              </div>

              <div className="p-5">
                <span className="text-xs text-cyan-400/80 uppercase tracking-wider">
                  {expo.category}
                </span>
                <h3 className="text-lg font-bold text-white mt-1 mb-2 line-clamp-1">
                  {expo.expoName}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-2 mb-4">
                  {expo.description}
                </p>
                <div className="space-y-2 text-xs text-slate-400 mb-5">
                  <p className="flex items-center gap-2">
                    <FaCalendarAlt className="text-cyan-500" />
                    {expo.startDate
                      ? new Date(expo.startDate).toLocaleDateString()
                      : '—'}{' '}
                    –{' '}
                    {expo.endDate
                      ? new Date(expo.endDate).toLocaleDateString()
                      : '—'}
                  </p>
                  <p className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-cyan-500" />
                    {[expo.venue, expo.city].filter(Boolean).join(', ') || '—'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(expo)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium bg-blue-600/15 text-cyan-300 hover:bg-blue-600/25 transition"
                  >
                    <FaEdit size={12} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(expo._id)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
                  >
                    <FaTrash size={12} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ManageExpos
