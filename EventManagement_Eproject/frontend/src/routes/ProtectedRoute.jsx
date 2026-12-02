
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

let ProtectedRoute = ({ allowedRoles }) => {

    let { user, isAuthenticated } = useAuth()

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    if (!allowedRoles.includes(user.role)) {
        if (user.role === 'admin') {
            return <Navigate to="/admin/dashboard" replace />
        }

        if (user.role === 'exhibitor') {
            return <Navigate to="/exhibitor/dashboard" replace />
        }

        if (user.role === 'attendee') {
            return <Navigate to="/attendee/dashboard" replace />
        }

        return <Navigate to="/login" replace />
    }

    return <Outlet />
}

export default ProtectedRoute
