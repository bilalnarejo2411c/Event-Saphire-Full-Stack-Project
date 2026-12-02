
import api from './api'

// Get All Applications
export let getApplications = async () => {
    let response = await api.get('/applications')
    return response.data
}

// Get Single Application
export let getApplicationById = async (id) => {
    let response = await api.get(`/applications/${id}`)
    return response.data
}

// Create Application
export let createApplication = async (applicationData) => {
    let response = await api.post('/applications', applicationData)
    return response.data
}

// Approve Application
export let approveApplication = async (id, adminNote = '') => {
    let response = await api.put(`/applications/${id}/approve`, {
        adminNote
    })
    return response.data
}

// Reject Application
export let rejectApplication = async (id, adminNote = '') => {
    let response = await api.put(`/applications/${id}/reject`, {
        adminNote
    })
    return response.data
}

// Delete Application
export let deleteApplication = async (id) => {
    let response = await api.delete(`/applications/${id}`)
    return response.data
}
