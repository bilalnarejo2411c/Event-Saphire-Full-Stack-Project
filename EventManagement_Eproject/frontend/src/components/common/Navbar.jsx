
import { Link, NavLink } from 'react-router-dom'

let Navbar = () => {

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <Link to="/" className="text-2xl font-bold text-blue-700">
                    EventSphere
                </Link>

                <div className="hidden md:flex items-center gap-8">

                    <NavLink to="/" className="text-slate-700 hover:text-blue-700">
                        Home
                    </NavLink>

                    <NavLink to="/about" className="text-slate-700 hover:text-blue-700">
                        About Us
                    </NavLink>

                    <NavLink to="/expos" className="text-slate-700 hover:text-blue-700">
                        Browse Expos
                    </NavLink>

                    <NavLink to="/contact" className="text-slate-700 hover:text-blue-700">
                        Contact
                    </NavLink>

                </div>

                <div className="flex items-center gap-3">

                    <Link
                        to="/login"
                        className="text-blue-700 font-semibold hover:text-blue-900"
                    >
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
                    >
                        Register
                    </Link>

                </div>

            </div>

        </nav>
    )
}

export default Navbar
