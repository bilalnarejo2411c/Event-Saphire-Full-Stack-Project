
import api from './api'

// Register User
export let registerUser = async (userData) => {
    let response = await api.post('/auth/register', userData)
    return response.data
}

// Login User
export let loginUser = async (userData) => {
    let response = await api.post('/auth/login', userData)
    return response.data
}

