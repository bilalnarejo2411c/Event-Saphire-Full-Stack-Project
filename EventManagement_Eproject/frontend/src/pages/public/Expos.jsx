import { useEffect, useState } from 'react'
import { getExpos } from '../../services/expoService'
import ExpoCard from '../../components/common/ExpoCard'
import { FaSearch, FaFilter } from 'react-icons/fa'

let Expos = () => {
  const [expos, setExpos] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const categories = [
    'All',
    'Technology',
    'Fashion',
    'Automobile',
    'Education',
    'Food & Beverage',
    'Other',
  ]

  useEffect(() => {
    const fetchExpos = async () => {
      try {
        const response = await getExpos()
        const expoList = Array.isArray(response)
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
    fetchExpos()
  }, [])

  const filtered = expos.filter((expo) => {
    const name = (expo.expoName || expo.title || '').toLowerCase()
    const desc = (expo.description || '').toLowerCase()
    const matchSearch =
      !search ||
      name.includes(search.toLowerCase()) ||
      desc.includes(search.toLowerCase())
    const matchCategory =
      category === 'All' || expo.category === category
    return matchSearch && matchCategory
  })

  return (
    <div className="min-h-screen bg-[#080F20] text-white">
      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/15 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20 text-center">
          <p className="text-cyan-400 text-sm font-semibold tracking-[3px] uppercase mb-4">
            Discover
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5">
            Explore Expos
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Discover world-class exhibitions, connect with innovators and unlock new opportunities.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10">
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between mb-10">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
            <input
              type="text"
              placeholder="Search expos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#14213A] border border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition"
            />
          </div>

          {/* Category chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <FaFilter className="text-slate-500 shrink-0" size={13} />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition ${
                  category === cat
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/20'
                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-2 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin mb-4" />
            <p className="text-slate-400">Loading expos...</p>
          </div>
        ) : filtered.length > 0 ? (
          <>
            <p className="text-slate-500 text-sm mb-6">
              Showing {filtered.length} exhibition{filtered.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((expo) => (
                <ExpoCard key={expo._id} expo={expo} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-24">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[#14213A] border border-white/5 flex items-center justify-center">
              <FaSearch className="text-3xl text-slate-600" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No expos found</h3>
            <p className="text-slate-400 max-w-md mx-auto">
              {search || category !== 'All'
                ? 'Try adjusting your search or filters.'
                : 'No exhibitions are available at the moment. Check back soon.'}
            </p>
          </div>
        )}
      </section>
    </div>
  )
}

export default Expos
