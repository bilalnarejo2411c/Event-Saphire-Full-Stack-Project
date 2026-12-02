
let BookmarkModel = require('../models/BookmarkModel')
let SessionModel = require('../models/SessionModel')
let mongoose = require('mongoose')

// Add Bookmark
exports.addBookmark = async (req, res) => {
    try {
        let { session } = req.body

        if (!session) {
            return res.status(400).json({
                message: "Session ID is required"
            })
        }

        if (!mongoose.isValidObjectId(session)) {
            return res.status(400).json({
                message: "Invalid Session ID"
            })
        }

        let existingSession = await SessionModel.findById(session)

        if (!existingSession) {
            return res.status(404).json({
                message: "Session not found"
            })
        }

        let bookmark = await BookmarkModel.create({
            user: req.user.id,
            session: session
        })

        res.status(201).json({
            message: "Bookmark added successfully",
            bookmark: bookmark
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "You have already bookmarked this session"
            })
        }

        res.status(500).json({
            message: "Error adding bookmark",
            error: error.message
        })
    }
}


// Get All Bookmarks
exports.getBookmarks = async (req, res) => {
    try {
        let filter = {}

        if (req.user.role !== "admin") {
            filter.user = req.user.id
        }

        let bookmarks = await BookmarkModel.find(filter)
            .populate('user', 'name email')
            .populate('session')

        res.status(200).json({ bookmarks })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching bookmarks',
            error: error.message
        })
    }
}


// Get Bookmark By ID
exports.getBookmarkById = async (req, res) => {
    try {
        let id = req.params.id

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid Bookmark ID"
            })
        }

        let filter = {
            _id: id
        }

        if (req.user.role !== "admin") {
            filter.user = req.user.id
        }

        let bookmark = await BookmarkModel.findOne(filter)
            .populate('user', 'name email')
            .populate('session')

        if (!bookmark) {
            return res.status(404).json({
                message: 'Bookmark not found'
            })
        }

        res.status(200).json({ bookmark })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching bookmark',
            error: error.message
        })
    }
}


// Remove Bookmark
exports.deleteBookmark = async (req, res) => {
    try {
        let id = req.params.id

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid Bookmark ID"
            })
        }

        let filter = {
            _id: id
        }

        if (req.user.role !== "admin") {
            filter.user = req.user.id
        }

        let bookmark = await BookmarkModel.findOneAndDelete(filter)

        if (!bookmark) {
            return res.status(404).json({
                message: 'Bookmark not found'
            })
        }

        res.status(200).json({
            message: 'Bookmark removed successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error removing bookmark',
            error: error.message
        })
    }
}
