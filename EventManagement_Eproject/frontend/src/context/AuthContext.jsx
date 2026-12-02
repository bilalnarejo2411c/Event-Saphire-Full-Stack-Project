
import { createContext, useContext, useState } from 'react'
import { loginUser, registerUser } from '../services/authService'

let AuthContext = createContext()

export let AuthProvider = ({ children }) => {

    let [user, setUser] = useState(() => {
        let savedUser = localStorage.getItem('user')
        return savedUser ? JSON.parse(savedUser) : null
    })

    let [token, setToken] = useState(() => {
        return localStorage.getItem('token') || null
    })

    // Login
    let login = async (userData) => {
        let response = await loginUser(userData)

        if (response.token && response.user) {
            localStorage.setItem('token', response.token)
            localStorage.setItem('user', JSON.stringify(response.user))

            setToken(response.token)
            setUser(response.user)
        }

        return response
    }

    // Register
    let register = async (userData) => {
        return await registerUser(userData)
    }

    // Logout
    let logout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')

        setToken(null)
        setUser(null)
    }

    let value = {
        user,
        token,
        isAuthenticated: !!token && !!user,
        login,
        register,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

// Custom Auth Hook
export let useAuth = () => {
    return useContext(AuthContext)
}
