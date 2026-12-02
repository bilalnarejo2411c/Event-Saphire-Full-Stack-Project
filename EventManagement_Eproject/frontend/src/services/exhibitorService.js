
import api from './api'

// Get All Exhibitors
export let getExhibitors = async () => {
    let response = await api.get('/exhibitors')
    return response.data
}

// Get Single Exhibitor
export let getExhibitorById = async (id) => {
    let response = await api.get(`/exhibitors/${id}`)
    return response.data
}

// Create Exhibitor Profile
export let createExhibitor = async (exhibitorData) => {
    let response = await api.post('/exhibitors', exhibitorData)
    return response.data
}

// Update Exhibitor Profile
export let updateExhibitor = async (id, exhibitorData) => {
    let response = await api.put(`/exhibitors/${id}`, exhibitorData)
    return response.data
}

// Delete Exhibitor Profile
export let deleteExhibitor = async (id) => {
    let response = await api.delete(`/exhibitors/${id}`)
    return response.data
}
