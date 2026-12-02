
import { FaBullseye, FaEye, FaHandshake, FaLightbulb, FaUsers } from 'react-icons/fa'

let About = () => {

    return (
        <div className="bg-white">

            {/* Page Header */}
            <section className="bg-blue-950 text-white py-20">
                <div className="max-w-7xl mx-auto px-6 text-center">

                    <h1 className="text-4xl md:text-5xl font-bold mb-5">
                        About EventSphere
                    </h1>

                    <p className="text-blue-200 text-lg max-w-3xl mx-auto leading-8">
                        Connecting organizers, exhibitors and attendees
                        through a smarter expo and trade show management
                        experience.
                    </p>

                </div>
            </section>

            {/* Introduction */}
            <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                <div>
                    <span className="text-blue-700 font-semibold uppercase tracking-wider">
                        Who We Are
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">
                        Making Exhibition Management Simpler
                    </h2>

                    <p className="text-slate-600 leading-8 mb-5">
                        EventSphere is an Expo and Trade Show Management
                        System designed to simplify the process of organizing,
                        managing and attending large-scale exhibitions.
                    </p>

                    <p className="text-slate-600 leading-8">
                        Our platform brings administrators, exhibitors and
                        attendees together in one place. From expo creation
                        and booth allocation to online registration and
                        session management, EventSphere provides a centralized
                        digital experience.
                    </p>
                </div>

                <div className="bg-blue-50 rounded-3xl p-10">
                    <div className="grid grid-cols-2 gap-5">

                        <div className="bg-white p-7 rounded-2xl shadow-sm">
                            <FaUsers className="text-4xl text-blue-700 mb-4" />
                            <h3 className="font-bold text-lg">Community</h3>
                            <p className="text-slate-500 text-sm mt-2">
                                Bringing people together
                            </p>
                        </div>

                        <div className="bg-white p-7 rounded-2xl shadow-sm">
                            <FaLightbulb className="text-4xl text-blue-700 mb-4" />
                            <h3 className="font-bold text-lg">Innovation</h3>
                            <p className="text-slate-500 text-sm mt-2">
                                Supporting new ideas
                            </p>
                        </div>

                        <div className="bg-white p-7 rounded-2xl shadow-sm">
                            <FaHandshake className="text-4xl text-blue-700 mb-4" />
                            <h3 className="font-bold text-lg">Partnership</h3>
                            <p className="text-slate-500 text-sm mt-2">
                                Building connections
                            </p>
                        </div>

                        <div className="bg-white p-7 rounded-2xl shadow-sm">
                            <FaBullseye className="text-4xl text-blue-700 mb-4" />
                            <h3 className="font-bold text-lg">Excellence</h3>
                            <p className="text-slate-500 text-sm mt-2">
                                Delivering quality
                            </p>
                        </div>

                    </div>
                </div>

            </section>

            {/* Mission and Vision */}
            <section className="bg-slate-50 py-20">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                            Our Mission & Vision
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        <div className="bg-white p-10 rounded-2xl shadow-sm">
                            <FaBullseye className="text-4xl text-blue-700 mb-5" />

                            <h3 className="text-2xl font-bold mb-4">
                                Our Mission
                            </h3>

                            <p className="text-slate-600 leading-8">
                                To provide an efficient and user-friendly
                                platform that simplifies expo management,
                                improves communication and creates valuable
                                opportunities for businesses and visitors.
                            </p>
                        </div>

                        <div className="bg-white p-10 rounded-2xl shadow-sm">
                            <FaEye className="text-4xl text-blue-700 mb-5" />

                            <h3 className="text-2xl font-bold mb-4">
                                Our Vision
                            </h3>

                            <p className="text-slate-600 leading-8">
                                To become a trusted digital platform for
                                exhibitions and trade shows, helping industries
                                connect, collaborate and grow through technology.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    )
}

export default About
