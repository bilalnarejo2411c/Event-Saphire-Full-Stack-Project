
let express = require('express')
let router = express.Router()

let {
    createSpeaker,
    getSpeakers,
    getSpeakerById,
    updateSpeaker,
    deleteSpeaker
} = require('../controllers/speaker.controller')

let { verifyToken } = require('../middleware/authMiddleware')
let { checkRole } = require('../middleware/roleMiddleware')

// View Speakers
router.get('/', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), getSpeakers)

// View Single Speaker
router.get('/:id', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), getSpeakerById)

// Create Speaker
router.post('/', verifyToken, checkRole('admin'), createSpeaker)

// Update Speaker
router.put('/:id', verifyToken, checkRole('admin'), updateSpeaker)

// Delete Speaker
router.delete('/:id', verifyToken, checkRole('admin'), deleteSpeaker)

module.exports = router
