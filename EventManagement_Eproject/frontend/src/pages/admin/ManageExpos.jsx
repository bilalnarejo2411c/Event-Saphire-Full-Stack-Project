
import { useEffect, useState } from 'react'
import { FaPlus, FaEdit, FaTrash, FaTimes, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'
import { toast } from 'react-toastify'
import {
    getExpos,
    createExpo,
    updateExpo,
    deleteExpo
} from '../../services/expoService'

let ManageExpos = () => {

    let [expos, setExpos] = useState([])
    let [showForm, setShowForm] = useState(false)
    let [editingId, setEditingId] = useState(null)
    let [loading, setLoading] = useState(false)
    let [saving, setSaving] = useState(false)

    let [formData, setFormData] = useState({
        expoName: '',
        category: 'Technology',
        description: '',
        startDate: '',
        endDate: '',
        venue: '',
        city: '',
        registrationDeadline: '',
        status: 'Upcoming',
        image: null
    })

    // Fetch All Expos
    let fetchExpos = async () => {
        try {
            setLoading(true)

            let response = await getExpos()

            setExpos(response.expos || [])
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to fetch expos')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchExpos()
    }, [])

    // Handle Input Changes
    let handleChange = (e) => {
        let { name, value, files } = e.target

        setFormData((previous) => ({
            ...previous,
            [name]: name === 'image' ? files[0] : value
        }))
    }

    // Reset Form
    let resetForm = () => {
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
            image: null
        })

        setEditingId(null)
        setShowForm(false)
    }

    // Open Add Form
    let handleAdd = () => {
        resetForm()
        setShowForm(true)
    }

    // Open Edit Form
    let handleEdit = (expo) => {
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
            image: null
        })

        setEditingId(expo._id)
        setShowForm(true)
    }

    // Submit Form
    let handleSubmit = async (e) => {
        e.preventDefault()

        if (new Date(formData.endDate) < new Date(formData.startDate)) {
            toast.error('End date cannot be earlier than start date')
            return
        }

        try {
            setSaving(true)

            let data = new FormData()

            Object.keys(formData).forEach((key) => {
                if (key === 'image') {
                    if (formData.image) {
                        data.append('image', formData.image)
                    }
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

    // Delete Expo
    let handleDelete = async (id) => {
        let confirmDelete = window.confirm(
            'Are you sure you want to delete this expo?'
        )

        if (!confirmDelete) {
            return
        }

        try {
            await deleteExpo(id)

            toast.success('Expo deleted successfully')
            await fetchExpos()

        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to delete expo')
        }
    }

    // Image URL
    let getImageUrl = (image) => {
        if (!image) {
            return null
        }

        if (image.startsWith('http')) {
            return image
        }

        let baseURL = import.meta.env.VITE_API_URL.replace('/api', '')

        return `${baseURL}/uploads/${image}`
    }

    return (
        <div>

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Manage Expos
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Create, update and manage exhibitions.
                    </p>
                </div>

                <button
                    onClick={handleAdd}
                    className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                    <FaPlus />
                    Add New Expo
                </button>

            </div>

            {/* Add / Edit Form */}
            {showForm && (

                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 mb-8">

                    <div className="flex items-center justify-between mb-6">

                        <h2 className="text-xl font-bold text-slate-900">
                            {editingId ? 'Update Expo' : 'Create New Expo'}
                        </h2>

                        <button
                            onClick={resetForm}
                            className="text-slate-500 hover:text-red-600 text-xl"
                            type="button"
                        >
                            <FaTimes />
                        </button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Expo Name *
                                </label>

                                <input
                                    type="text"
                                    name="expoName"
                                    value={formData.expoName}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
                                    placeholder="Enter expo name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Category *
                                </label>

                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
                                >
                                    {['Technology', 'Fashion', 'Automobile', 'Education', 'Food & Beverage', 'Other'].map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold mb-2">
                                    Description *
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
                                    placeholder="Enter expo description"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Start Date *
                                </label>

                                <input
                                    type="date"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    End Date *
                                </label>

                                <input
                                    type="date"
                                    name="endDate"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Venue *
                                </label>

                                <input
                                    type="text"
                                    name="venue"
                                    value={formData.venue}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
                                    placeholder="Enter venue"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    City *
                                </label>

                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
                                    placeholder="Enter city"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Registration Deadline
                                </label>

                                <input
                                    type="date"
                                    name="registrationDeadline"
                                    value={formData.registrationDeadline}
                                    onChange={handleChange}
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
                                />
                            </div>

                            {editingId && (
                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Status
                                    </label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
                                    >
                                        {['Upcoming', 'Ongoing', 'Completed', 'Cancelled'].map((item) => (
                                            <option key={item} value={item}>
                                                {item}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold mb-2">
                                    Expo Image {editingId ? '(Optional - select to replace)' : '(Optional)'}
                                </label>

                                <input
                                    type="file"
                                    name="image"
                                    accept=".jpg,.jpeg,.png,.webp"
                                    onChange={handleChange}
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3"
                                />

                                <p className="text-xs text-slate-500 mt-2">
                                    JPG, JPEG, PNG or WEBP. Maximum size 5 MB.
                                </p>
                            </div>

                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 mt-7">

                            <button
                                type="submit"
                                disabled={saving}
                                className="bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white px-7 py-3 rounded-lg font-semibold transition"
                            >
                                {saving
                                    ? 'Saving...'
                                    : editingId
                                        ? 'Update Expo'
                                        : 'Create Expo'}
                            </button>

                            <button
                                type="button"
                                onClick={resetForm}
                                className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-7 py-3 rounded-lg font-semibold transition"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>
            )}

            {/* Expo Listing */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">

                <div className="p-6 border-b border-slate-100">
                    <h2 className="text-xl font-bold text-slate-900">
                        All Expos ({expos.length})
                    </h2>
                </div>

                {loading ? (

                    <p className="text-center py-12 text-slate-500">
                        Loading expos...
                    </p>

                ) : expos.length === 0 ? (

                    <div className="text-center py-16">
                        <FaCalendarAlt className="text-4xl text-slate-300 mx-auto mb-4" />

                        <h3 className="text-lg font-semibold text-slate-700">
                            No Expos Found
                        </h3>

                        <p className="text-slate-500 mt-2">
                            Click Add New Expo to create your first exhibition.
                        </p>
                    </div>

                ) : (

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">

                        {expos.map((expo) => (

                            <div
                                key={expo._id}
                                className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition"
                            >

                                {expo.image && (
                                    <img
                                        src={getImageUrl(expo.image)}
                                        alt={expo.expoName}
                                        className="w-full h-48 object-cover"
                                    />
                                )}

                                <div className="p-5">

                                    <div className="flex items-start justify-between gap-3 mb-3">

                                        <h3 className="text-xl font-bold text-slate-900">
                                            {expo.expoName}
                                        </h3>

                                        <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full whitespace-nowrap">
                                            {expo.status}
                                        </span>

                                    </div>

                                    <span className="text-sm text-purple-700 font-semibold">
                                        {expo.category}
                                    </span>

                                    <p className="text-slate-500 text-sm leading-6 mt-3 mb-4">
                                        {expo.description}
                                    </p>

                                    <div className="space-y-2 text-sm text-slate-600">

                                        <p className="flex items-center gap-2">
                                            <FaCalendarAlt className="text-blue-700" />
                                            {new Date(expo.startDate).toLocaleDateString()} - {new Date(expo.endDate).toLocaleDateString()}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <FaMapMarkerAlt className="text-blue-700" />
                                            {expo.venue}, {expo.city}
                                        </p>

                                    </div>

                                    <div className="flex gap-3 mt-6">

                                        <button
                                            onClick={() => handleEdit(expo)}
                                            className="flex-1 flex items-center justify-center gap-2 bg-blue-100 text-blue-700 hover:bg-blue-200 py-3 rounded-lg font-semibold transition"
                                        >
                                            <FaEdit />
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(expo._id)}
                                            className="flex-1 flex items-center justify-center gap-2 bg-red-100 text-red-700 hover:bg-red-200 py-3 rounded-lg font-semibold transition"
                                        >
                                            <FaTrash />
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    )
}

export default ManageExpos
