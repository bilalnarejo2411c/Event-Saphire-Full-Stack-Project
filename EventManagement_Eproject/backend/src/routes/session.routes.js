
let express = require('express')
let router = express.Router()

let {
    createSession,
    getSessions,
    getSessionById,
    updateSession,
    deleteSession
} = require('../controllers/session.controller')

let { verifyToken } = require('../middleware/authMiddleware')
let { checkRole } = require('../middleware/roleMiddleware')

// View Sessions
router.get('/', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), getSessions)

// View Single Session
router.get('/:id', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), getSessionById)

// Create Session
router.post('/', verifyToken, checkRole('admin'), createSession)

// Update Session
router.put('/:id', verifyToken, checkRole('admin'), updateSession)

// Delete Session
router.delete('/:id', verifyToken, checkRole('admin'), deleteSession)

module.exports = router
