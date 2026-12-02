
import api from './api'

// Get All Feedbacks
export let getFeedbacks = async () => {
    let response = await api.get('/feedback')
    return response.data
}

// Get Single Feedback
export let getFeedbackById = async (id) => {
    let response = await api.get(`/feedback/${id}`)
    return response.data
}

// Create Feedback
export let createFeedback = async (feedbackData) => {
    let response = await api.post('/feedback', feedbackData)
    return response.data
}

// Update Feedback
export let updateFeedback = async (id, feedbackData) => {
    let response = await api.put(`/feedback/${id}`, feedbackData)
    return response.data
}

// Delete Feedback
export let deleteFeedback = async (id) => {
    let response = await api.delete(`/feedback/${id}`)
    return response.data
}
