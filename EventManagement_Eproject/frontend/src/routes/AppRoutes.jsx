
import { Routes, Route } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'
import DashboardLayout from '../layouts/DashboardLayout'

import ProtectedRoute from './ProtectedRoute'
import PublicRoute from './PublicRoute'

import Home from '../pages/public/Home'
import About from '../pages/public/About'
import Contact from '../pages/public/Contact'
import Expos from '../pages/public/Expos'
import ExpoDetails from '../pages/public/ExpoDetails'
import Error404 from '../pages/public/Error404'

import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'

import AdminDashboard from '../pages/admin/AdminDashboard'
import ManageExpos from '../pages/admin/ManageExpos'

import ExhibitorDashboard from '../pages/exhibitor/ExhibitorDashboard'
import AttendeeDashboard from '../pages/attendee/AttendeeDashboard'

let AppRoutes = () => {

    return (
        <Routes>

            {/* Public Website With Navbar and Footer */}
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/expos" element={<Expos />} />
                <Route path="/expos/:id" element={<ExpoDetails />} />
            </Route>

            {/* Authentication Pages Without Navbar and Footer */}
            <Route element={<PublicRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route element={<DashboardLayout />}>
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/expos" element={<ManageExpos />} />
                </Route>
            </Route>

            {/* Exhibitor Routes */}
            <Route element={<ProtectedRoute allowedRoles={['exhibitor']} />}>
                <Route element={<DashboardLayout />}>
                    <Route path="/exhibitor/dashboard" element={<ExhibitorDashboard />} />
                </Route>
            </Route>

            {/* Attendee Routes */}
            <Route element={<ProtectedRoute allowedRoles={['attendee']} />}>
                <Route element={<DashboardLayout />}>
                    <Route path="/attendee/dashboard" element={<AttendeeDashboard />} />
                </Route>
            </Route>

            {/* 404 Page */}
            <Route path="*" element={<Error404 />} />

        </Routes>
    )
}

export default AppRoutes
