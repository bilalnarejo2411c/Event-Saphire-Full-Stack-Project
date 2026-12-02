
import api from './api'

// Get All Sessions
export let getSessions = async () => {
    let response = await api.get('/sessions')
    return response.data
}

// Get Single Session
export let getSessionById = async (id) => {
    let response = await api.get(`/sessions/${id}`)
    return response.data
}

// Create Session
export let createSession = async (sessionData) => {
    let response = await api.post('/sessions', sessionData)
    return response.data
}

// Update Session
export let updateSession = async (id, sessionData) => {
    let response = await api.put(`/sessions/${id}`, sessionData)
    return response.data
}

// Delete Session
export let deleteSession = async (id) => {
    let response = await api.delete(`/sessions/${id}`)
    return response.data
}
