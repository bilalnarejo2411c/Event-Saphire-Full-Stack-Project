
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getExpoById } from '../../services/expoService'
import { FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'

let ExpoDetails = () => {

    let { id } = useParams()

    let [expo, setExpo] = useState(null)
    let [loading, setLoading] = useState(true)
    let [error, setError] = useState('')

    // Fetch Single Expo
    let fetchExpo = async () => {
        try {
            let response = await getExpoById(id)

            let expoData = response.expo || response.data || response

            setExpo(expoData)

        } catch (error) {
            console.log('Error fetching expo:', error)
            setError(
                error.response?.data?.message || 'Unable to load expo details.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchExpo()
    }, [id])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-slate-500 text-lg">
                    Loading expo details...
                </p>
            </div>
        )
    }

    if (error || !expo) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">
                        Expo Not Found
                    </h2>

                    <p className="text-slate-500 mb-6">
                        {error || 'The requested expo does not exist.'}
                    </p>

                    <Link
                        to="/expos"
                        className="bg-blue-700 text-white px-6 py-3 rounded-lg"
                    >
                        Back to Expos
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50">

            <section className="bg-blue-950 text-white py-16">
                <div className="max-w-7xl mx-auto px-6">

                    <Link
                        to="/expos"
                        className="text-blue-200 hover:text-white mb-6 inline-block"
                    >
                        ← Back to Expos
                    </Link>

                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        {expo.title || expo.expoName || expo.name || 'Expo Details'}
                    </h1>

                    <p className="text-blue-200 text-lg">
                        Explore exhibition details and opportunities.
                    </p>

                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">

                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

                    {expo.image && (
                        <img
                            src={expo.image}
                            alt={expo.title || expo.expoName || 'Expo'}
                            className="w-full h-72 md:h-96 object-cover"
                        />
                    )}

                    <div className="p-8 md:p-12">

                        <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            {expo.status || 'Upcoming'}
                        </span>

                        <h2 className="text-3xl font-bold text-slate-900 mb-5">
                            About This Expo
                        </h2>

                        <p className="text-slate-600 leading-8 mb-8">
                            {expo.description || 'No description available for this expo.'}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-200 pt-8">

                            <div className="flex items-center gap-4">
                                <FaCalendarAlt className="text-2xl text-blue-700" />

                                <div>
                                    <h3 className="font-semibold text-slate-800">
                                        Start Date
                                    </h3>

                                    <p className="text-slate-500">
                                        {expo.startDate
                                            ? new Date(expo.startDate).toLocaleDateString()
                                            : 'Not announced'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <FaMapMarkerAlt className="text-2xl text-blue-700" />

                                <div>
                                    <h3 className="font-semibold text-slate-800">
                                        Location
                                    </h3>

                                    <p className="text-slate-500">
                                        {expo.location || expo.venue || 'Not announced'}
                                    </p>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>

            </section>

        </div>
    )
}

export default ExpoDetails
