
import api from './api'

// Get All Speakers
export let getSpeakers = async () => {
    let response = await api.get('/speakers')
    return response.data
}

// Get Single Speaker
export let getSpeakerById = async (id) => {
    let response = await api.get(`/speakers/${id}`)
    return response.data
}

// Create Speaker
export let createSpeaker = async (speakerData) => {
    let response = await api.post('/speakers', speakerData)
    return response.data
}

// Update Speaker
export let updateSpeaker = async (id, speakerData) => {
    let response = await api.put(`/speakers/${id}`, speakerData)
    return response.data
}

// Delete Speaker
export let deleteSpeaker = async (id) => {
    let response = await api.delete(`/speakers/${id}`)
    return response.data
}
