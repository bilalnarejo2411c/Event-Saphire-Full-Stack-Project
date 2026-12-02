
import { Link } from 'react-router-dom'

let Error404 = () => {

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

            <div className="text-center bg-white p-10 rounded-2xl shadow-lg max-w-lg w-full">

                <h1 className="text-8xl font-bold text-blue-700 mb-4">
                    404
                </h1>

                <h2 className="text-3xl font-bold text-slate-800 mb-3">
                    Page Not Found
                </h2>

                <p className="text-slate-500 mb-8">
                    Sorry! The page you are looking for does not exist
                    or may have been moved.
                </p>

                <Link
                    to="/"
                    className="inline-block bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
                >
                    Back to Home
                </Link>

            </div>

        </div>
    )
}

export default Error404
