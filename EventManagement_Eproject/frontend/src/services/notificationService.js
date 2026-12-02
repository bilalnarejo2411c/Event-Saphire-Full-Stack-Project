
import api from './api'

// Get All Notifications
export let getNotifications = async () => {
    let response = await api.get('/notifications')
    return response.data
}

// Get Single Notification
export let getNotificationById = async (id) => {
    let response = await api.get(`/notifications/${id}`)
    return response.data
}

// Create Notification
export let createNotification = async (notificationData) => {
    let response = await api.post('/notifications', notificationData)
    return response.data
}

// Mark Notification as Read
export let markNotificationAsRead = async (id) => {
    let response = await api.put(`/notifications/${id}/read`)
    return response.data
}

// Delete Notification
export let deleteNotification = async (id) => {
    let response = await api.delete(`/notifications/${id}`)
    return response.data
}
