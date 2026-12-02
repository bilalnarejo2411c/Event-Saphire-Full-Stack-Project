
import { Link } from 'react-router-dom'
import { FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'

let ExpoCard = ({ expo }) => {

    return (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition duration-300 border border-slate-100">

            <div className="h-52 bg-slate-200 overflow-hidden">

                {expo.image ? (
                    <img
                        src={expo.image}
                        alt={expo.title || expo.expoName || 'Expo'}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900 to-blue-600 text-white">
                        <span className="text-3xl font-bold">
                            EventSphere
                        </span>
                    </div>
                )}

            </div>

            <div className="p-6">

                <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    {expo.status || 'Upcoming'}
                </span>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {expo.title || expo.expoName || expo.name || 'Untitled Expo'}
                </h3>

                <p className="text-slate-500 text-sm leading-6 mb-5 line-clamp-2">
                    {expo.description || 'Discover this exciting exhibition and explore new opportunities.'}
                </p>

                <div className="space-y-3 text-sm text-slate-500 mb-6">

                    <p className="flex items-center gap-3">
                        <FaCalendarAlt className="text-blue-700" />
                        {expo.startDate
                            ? new Date(expo.startDate).toLocaleDateString()
                            : 'Date to be announced'}
                    </p>

                    <p className="flex items-center gap-3">
                        <FaMapMarkerAlt className="text-blue-700" />
                        {expo.location || expo.venue || 'Location to be announced'}
                    </p>

                </div>

                <Link
                    to={`/expos/${expo._id}`}
                    className="block text-center bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
                >
                    View Details
                </Link>

            </div>

        </div>
    )
}

export default ExpoCard
