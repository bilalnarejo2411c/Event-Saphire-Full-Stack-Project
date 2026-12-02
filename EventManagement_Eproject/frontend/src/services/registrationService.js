
import api from './api'

// Get All Registrations
export let getRegistrations = async () => {
    let response = await api.get('/registrations')
    return response.data
}

// Get Single Registration
export let getRegistrationById = async (id) => {
    let response = await api.get(`/registrations/${id}`)
    return response.data
}

// Create Registration
export let createRegistration = async (registrationData) => {
    let response = await api.post('/registrations', registrationData)
    return response.data
}

// Cancel Registration
export let cancelRegistration = async (id) => {
    let response = await api.put(`/registrations/${id}/cancel`)
    return response.data
}

// Delete Registration
export let deleteRegistration = async (id) => {
    let response = await api.delete(`/registrations/${id}`)
    return response.data
}
