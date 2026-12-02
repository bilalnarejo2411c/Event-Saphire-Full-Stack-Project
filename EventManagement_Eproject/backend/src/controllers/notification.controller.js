
let NotificationModel = require('../models/NotificationModel')
let UserModel = require('../models/UserModel')
let mongoose = require('mongoose')

// Create Notification
exports.createNotification = async (req, res) => {
    try {
        let { user, title, message, type, link } = req.body

        if (!user || !title || !message) {
            return res.status(400).json({
                message: 'User, title and message are required'
            })
        }

        if (
            typeof title !== 'string' ||
            typeof message !== 'string' ||
            !title.trim() ||
            !message.trim()
        ) {
            return res.status(400).json({
                message: 'Title and message cannot be empty'
            })
        }

        if (!mongoose.isValidObjectId(user)) {
            return res.status(400).json({
                message: 'Invalid user ID'
            })
        }

        if (type !== undefined && typeof type !== 'string') {
            return res.status(400).json({
                message: 'Invalid notification type'
            })
        }

        let allowedTypes = [
            'Expo',
            'Application',
            'Registration',
            'Booth',
            'General'
        ]

        if (type !== undefined && !allowedTypes.includes(type)) {
            return res.status(400).json({
                message: 'Invalid notification type'
            })
        }

        if (link !== undefined && typeof link !== 'string') {
            return res.status(400).json({
                message: 'Invalid notification link'
            })
        }

        let existingUser = await UserModel.findById(user)

        if (!existingUser) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        let notification = await NotificationModel.create({
            user: user,
            title: title.trim(),
            message: message.trim(),
            type: type || 'General',
            link: link ? link.trim() : ''
        })

        res.status(201).json({
            message: 'Notification sent successfully',
            notification
        })

    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Invalid notification data',
                error: error.message
            })
        }

        res.status(500).json({
            message: 'Error creating notification',
            error: error.message
        })
    }
}


// Get All Notifications
exports.getNotifications = async (req, res) => {
    try {
        let filter = {}

        if (req.user.role !== 'admin') {
            filter.user = req.user.id
        }

        let notifications = await NotificationModel.find(filter)
            .populate('user', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json({ notifications })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching notifications',
            error: error.message
        })
    }
}


// Get Single Notification
exports.getNotificationById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Notification ID'
            })
        }

        let filter = { _id: req.params.id }

        if (req.user.role !== 'admin') {
            filter.user = req.user.id
        }

        let notification = await NotificationModel.findOne(filter)
            .populate('user', 'name email')

        if (!notification) {
            return res.status(404).json({
                message: 'Notification not found'
            })
        }

        res.status(200).json({ notification })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching notification',
            error: error.message
        })
    }
}


// Mark Notification As Read
exports.markAsRead = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Notification ID'
            })
        }

        let filter = { _id: req.params.id }

        if (req.user.role !== 'admin') {
            filter.user = req.user.id
        }

        let notification = await NotificationModel.findOneAndUpdate(
            filter,
            { isRead: true },
            { new: true, runValidators: true }
        )

        if (!notification) {
            return res.status(404).json({
                message: 'Notification not found'
            })
        }

        res.status(200).json({
            message: 'Notification marked as read',
            notification
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error updating notification',
            error: error.message
        })
    }
}


// Delete Notification
exports.deleteNotification = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Notification ID'
            })
        }

        let filter = { _id: req.params.id }

        if (req.user.role !== 'admin') {
            filter.user = req.user.id
        }

        let notification = await NotificationModel.findOneAndDelete(filter)

        if (!notification) {
            return res.status(404).json({
                message: 'Notification not found'
            })
        }

        res.status(200).json({
            message: 'Notification deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting notification',
            error: error.message
        })
    }
}
