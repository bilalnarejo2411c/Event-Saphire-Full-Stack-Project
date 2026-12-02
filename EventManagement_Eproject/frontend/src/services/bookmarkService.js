
import api from './api'

// Get All Bookmarks
export let getBookmarks = async () => {
    let response = await api.get('/bookmarks')
    return response.data
}

// Get Single Bookmark
export let getBookmarkById = async (id) => {
    let response = await api.get(`/bookmarks/${id}`)
    return response.data
}

// Add Bookmark
export let addBookmark = async (bookmarkData) => {
    let response = await api.post('/bookmarks', bookmarkData)
    return response.data
}

// Delete Bookmark
export let deleteBookmark = async (id) => {
    let response = await api.delete(`/bookmarks/${id}`)
    return response.data
}
