
import axios from 'axios'

let api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

// Automatically attach JWT token to API requests
api.interceptors.request.use(
    (config) => {
        let token = localStorage.getItem('token')

        if (token) {
            config.headers.Authorization = token
        }

        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

export default api
