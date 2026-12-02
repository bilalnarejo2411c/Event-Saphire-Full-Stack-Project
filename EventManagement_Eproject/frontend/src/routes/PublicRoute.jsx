
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

let PublicRoute = () => {

    let { user, isAuthenticated } = useAuth()

    if (isAuthenticated) {

        if (user.role === 'admin') {
            return <Navigate to="/admin/dashboard" replace />
        }

        if (user.role === 'exhibitor') {
            return <Navigate to="/exhibitor/dashboard" replace />
        }

        if (user.role === 'attendee') {
            return <Navigate to="/attendee/dashboard" replace />
        }
    }

    return <Outlet />
}

export default PublicRoute
 