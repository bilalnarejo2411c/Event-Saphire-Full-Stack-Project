
import { FaCalendarAlt, FaTicketAlt, FaBookmark, FaBell } from 'react-icons/fa'

let AttendeeDashboard = () => {

    let stats = [
        {
            title: 'Browse Expos',
            value: 'Explore',
            icon: <FaCalendarAlt />,
            color: 'bg-blue-100 text-blue-700'
        },
        {
            title: 'My Registrations',
            value: 'View',
            icon: <FaTicketAlt />,
            color: 'bg-purple-100 text-purple-700'
        },
        {
            title: 'My Bookmarks',
            value: 'View',
            icon: <FaBookmark />,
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
                    Attendee Dashboard
                </h1>

                <p className="text-slate-500 mt-2">
                    Welcome to your EventSphere attendee panel.
                </p>
            </div>

            {/* Dashboard Cards */}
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
            <div className="bg-gradient-to-r from-green-950 to-green-700 text-white p-8 md:p-10 rounded-2xl">

                <h2 className="text-2xl font-bold mb-4">
                    Discover Amazing Exhibitions
                </h2>

                <p className="text-green-100 leading-7 max-w-3xl">
                    Explore upcoming expos, register for events,
                    discover exhibitors, view event schedules,
                    bookmark interesting sessions and stay updated
                    with your notifications.
                </p>

            </div>

        </div>
    )
}

export default AttendeeDashboard
