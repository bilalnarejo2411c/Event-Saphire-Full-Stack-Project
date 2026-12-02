
import api from './api'

// Get All Expos
export let getExpos = async () => {
    let response = await api.get('/expos')
    return response.data
}

// Get Single Expo
export let getExpoById = async (id) => {
    let response = await api.get(`/expos/${id}`)
    return response.data
}

// Create Expo
export let createExpo = async (expoData) => {
    let response = await api.post('/expos', expoData)
    return response.data
}

// Update Expo
export let updateExpo = async (id, expoData) => {
    let response = await api.put(`/expos/${id}`, expoData)
    return response.data
}

// Delete Expo
export let deleteExpo = async (id) => {
    let response = await api.delete(`/expos/${id}`)
    return response.data
}
