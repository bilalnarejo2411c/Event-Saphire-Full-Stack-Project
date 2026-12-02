
let express = require('express')
let router = express.Router()

let {
    addBookmark,
    getBookmarks,
    getBookmarkById,
    deleteBookmark
} = require('../controllers/bookmark.controller')

let { verifyToken } = require('../middleware/authMiddleware')
let { checkRole } = require('../middleware/roleMiddleware')

// View Bookmarks
router.get('/', verifyToken, checkRole('attendee'), getBookmarks)

// View Single Bookmark
router.get('/:id', verifyToken, checkRole('attendee'), getBookmarkById)

// Add Bookmark
router.post('/', verifyToken, checkRole('attendee'), addBookmark)

// Remove Bookmark
router.delete('/:id', verifyToken, checkRole('attendee'), deleteBookmark)

module.exports = router
