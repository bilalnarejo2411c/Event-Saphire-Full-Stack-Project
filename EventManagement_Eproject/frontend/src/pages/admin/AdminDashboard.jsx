
import { FaCalendarAlt, FaBuilding, FaUsers, FaMicrophone } from 'react-icons/fa'

let AdminDashboard = () => {

    let stats = [
        {
            title: 'Total Expos',
            value: 'Manage',
            icon: <FaCalendarAlt />,
            color: 'bg-blue-100 text-blue-700'
        },
        {
            title: 'Exhibitors',
            value: 'Manage',
            icon: <FaBuilding />,
            color: 'bg-purple-100 text-purple-700'
        },
        {
            title: 'Attendees',
            value: 'Manage',
            icon: <FaUsers />,
            color: 'bg-green-100 text-green-700'
        },
        {
            title: 'Speakers',
            value: 'Manage',
            icon: <FaMicrophone />,
            color: 'bg-orange-100 text-orange-700'
        }
    ]

    return (
        <div>

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">
                    Admin Dashboard
                </h1>

                <p className="text-slate-500 mt-2">
                    Welcome to your EventSphere administration panel.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

                {stats.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                    >

                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${item.color}`}>
                            {item.icon}
                        </div>

                        <h3 className="text-slate-500 mt-5">
                            {item.title}
                        </h3>

                        <p className="text-2xl font-bold text-slate-900 mt-2">
                            {item.value}
                        </p>

                    </div>
                ))}

            </div>

            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-950 to-blue-700 text-white p-8 md:p-10 rounded-2xl">

                <h2 className="text-2xl font-bold mb-4">
                    Manage Your EventSphere Platform
                </h2>

                <p className="text-blue-100 leading-7 max-w-3xl">
                    Manage exhibitions, review exhibitor applications,
                    allocate booths, organize sessions and speakers,
                    monitor attendees and manage platform activities
                    from one centralized dashboard.
                </p>

            </div>

        </div>
    )
}

export default AdminDashboard
