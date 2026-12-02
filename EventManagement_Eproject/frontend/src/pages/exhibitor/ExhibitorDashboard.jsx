
import { FaBuilding, FaFileAlt, FaStore, FaBell } from 'react-icons/fa'

let ExhibitorDashboard = () => {

    let stats = [
        {
            title: 'Company Profile',
            value: 'Manage',
            icon: <FaBuilding />,
            color: 'bg-blue-100 text-blue-700'
        },
        {
            title: 'My Applications',
            value: 'View',
            icon: <FaFileAlt />,
            color: 'bg-purple-100 text-purple-700'
        },
        {
            title: 'My Booth',
            value: 'View',
            icon: <FaStore />,
            color: 'bg-green-100 text-green-700'
        },
        {
            title: 'Notifications',
            value: 'View',
            icon: <FaBell />,
            color: 'bg-orange-100 text-orange-700'
        }
    ]

    return (
        <div>

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">
                    Exhibitor Dashboard
                </h1>

                <p className="text-slate-500 mt-2">
                    Welcome to your EventSphere exhibitor panel.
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
            <div className="bg-gradient-to-r from-purple-950 to-purple-700 text-white p-8 md:p-10 rounded-2xl">

                <h2 className="text-2xl font-bold mb-4">
                    Grow Your Business with EventSphere
                </h2>

                <p className="text-purple-100 leading-7 max-w-3xl">
                    Manage your company profile, apply for upcoming
                    exhibitions, track your application status, view
                    your allocated booth and stay updated with event
                    notifications.
                </p>

            </div>

        </div>
    )
}

export default ExhibitorDashboard
