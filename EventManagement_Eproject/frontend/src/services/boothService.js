
import api from './api'

// Get All Booths
export let getBooths = async () => {
    let response = await api.get('/booths')
    return response.data
}

// Get Single Booth
export let getBoothById = async (id) => {
    let response = await api.get(`/booths/${id}`)
    return response.data
}

// Create Booth
export let createBooth = async (boothData) => {
    let response = await api.post('/booths', boothData)
    return response.data
}

// Update Booth
export let updateBooth = async (id, boothData) => {
    let response = await api.put(`/booths/${id}`, boothData)
    return response.data
}

// Allocate Booth
export let allocateBooth = async (id, allocationData) => {
    let response = await api.put(`/booths/${id}/allocate`, allocationData)
    return response.data
}

// Delete Booth
export let deleteBooth = async (id) => {
    let response = await api.delete(`/booths/${id}`)
    return response.data
}
