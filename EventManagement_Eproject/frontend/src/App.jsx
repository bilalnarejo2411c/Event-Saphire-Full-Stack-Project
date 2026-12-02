
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa'

import AppRoutes from './routes/AppRoutes'

let App = () => {

    return (
        <BrowserRouter>

            <div className="fixed bottom-5 right-5 z-[9999] bg-white p-6 rounded-xl shadow-2xl flex gap-6">

                <FaUser className="text-4xl text-red-500" />

                <FaEnvelope className="text-4xl text-blue-500" />

                <FaLock className="text-4xl text-green-500" />

            </div>

            <AppRoutes />

            <ToastContainer
                position="top-right"
                autoClose={3000}
                theme="colored"
            />

        </BrowserRouter>
    )
}

export default App
