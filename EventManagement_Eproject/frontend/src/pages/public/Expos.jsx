
import { useEffect, useState } from 'react'
import { getExpos } from '../../services/expoService'
import ExpoCard from '../../components/common/ExpoCard'

let Expos = () => {

    let [expos, setExpos] = useState([])
    let [loading, setLoading] = useState(true)

    // Fetch Expos
    let fetchExpos = async () => {
        try {
            let response = await getExpos()

            let expoList = Array.isArray(response)
                ? response
                : response.expos || response.data || []

            setExpos(expoList)

        } catch (error) {
            console.log('Error fetching expos:', error)
            setExpos([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchExpos()
    }, [])

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Page Header */}
            <section className="bg-blue-950 text-white py-16">
                <div className="max-w-7xl mx-auto px-6 text-center">

                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Explore Expos
                    </h1>

                    <p className="text-blue-200 text-lg">
                        Discover exhibitions, explore opportunities and connect with businesses.
                    </p>

                </div>
            </section>

            {/* Expo Listing */}
            <section className="max-w-7xl mx-auto px-6 py-16">

                <div className="mb-10">
                    <h2 className="text-3xl font-bold text-slate-900">
                        Available Exhibitions
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Explore all exhibitions available on EventSphere.
                    </p>
                </div>

                {loading ? (

                    <p className="text-center text-slate-500 py-16">
                        Loading expos...
                    </p>

                ) : expos.length > 0 ? (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {expos.map((expo) => (
                            <ExpoCard
                                key={expo._id}
                                expo={expo}
                            />
                        ))}

                    </div>

                ) : (

                    <div className="bg-white rounded-2xl p-12 text-center shadow-sm">

                        <h3 className="text-2xl font-bold text-slate-800 mb-3">
                            No Expos Available
                        </h3>

                        <p className="text-slate-500">
                            There are currently no exhibitions available.
                            Please check again later.
                        </p>

                    </div>

                )}

            </section>

        </div>
    )
}

export default Expos
