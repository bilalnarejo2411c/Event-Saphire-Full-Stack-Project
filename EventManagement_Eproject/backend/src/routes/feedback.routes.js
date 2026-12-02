
let express = require('express')
let router = express.Router()

let {
    createFeedback,
    getFeedbacks,
    getFeedbackById,
    updateFeedback,
    deleteFeedback
} = require('../controllers/feedback.controller')

let { verifyToken } = require('../middleware/authMiddleware')
let { checkRole } = require('../middleware/roleMiddleware')

// View Feedbacks
router.get('/', verifyToken, checkRole('admin', 'attendee'), getFeedbacks)

// View Single Feedback
router.get('/:id', verifyToken, checkRole('admin', 'attendee'), getFeedbackById)

// Create Feedback
router.post('/', verifyToken, checkRole('attendee'), createFeedback)

// Update Feedback
router.put('/:id', verifyToken, checkRole('attendee'), updateFeedback)

// Delete Feedback
router.delete('/:id', verifyToken, checkRole('attendee', 'admin'), deleteFeedback)

module.exports = router
