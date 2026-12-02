
import { Link } from 'react-router-dom'

let Footer = () => {

    return (
        <footer className="bg-slate-900 text-white pt-12 pb-6">

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

                    <div>
                        <h2 className="text-2xl font-bold text-blue-400 mb-4">
                            EventSphere
                        </h2>

                        <p className="text-slate-400 leading-7">
                            A complete Expo and Trade Show Management
                            System connecting organizers, exhibitors
                            and attendees.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3 text-slate-400">

                            <Link to="/" className="hover:text-white">Home</Link>
                            <Link to="/about" className="hover:text-white">About Us</Link>
                            <Link to="/expos" className="hover:text-white">Browse Expos</Link>
                            <Link to="/contact" className="hover:text-white">Contact Us</Link>

                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Contact Information
                        </h3>

                        <div className="text-slate-400 space-y-3">
                            <p>Email: info@eventsphere.com</p>
                            <p>Phone: +92 300 1234567</p>
                            <p>Location: Karachi, Pakistan</p>
                        </div>
                    </div>

                </div>

                <div className="border-t border-slate-700 pt-6 text-center text-slate-400">
                    <p>
                        © {new Date().getFullYear()} EventSphere.
                        All Rights Reserved.
                    </p>
                </div>

            </div>

        </footer>
    )
}

export default Footer
