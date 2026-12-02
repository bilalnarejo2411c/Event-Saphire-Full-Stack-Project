
let express = require('express')
let router = express.Router()

let {
    createNotification,
    getNotifications,
    getNotificationById,
    markAsRead,
    deleteNotification
} = require('../controllers/notification.controller')

let { verifyToken } = require('../middleware/authMiddleware')
let { checkRole } = require('../middleware/roleMiddleware')

// View Notifications
router.get('/', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), getNotifications)

// View Single Notification
router.get('/:id', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), getNotificationById)

// Create Notification
router.post('/', verifyToken, checkRole('admin'), createNotification)

// Mark Notification as Read
router.put('/:id/read', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), markAsRead)

// Delete Notification
router.delete('/:id', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), deleteNotification)

module.exports = router
