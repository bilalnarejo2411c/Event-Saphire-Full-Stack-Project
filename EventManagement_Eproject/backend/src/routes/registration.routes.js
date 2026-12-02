
let express = require('express')
let router = express.Router()

let {
    createRegistration,
    getRegistrations,
    getRegistrationById,
    cancelRegistration,
    deleteRegistration
} = require('../controllers/registration.controller')

let { verifyToken } = require('../middleware/authMiddleware')
let { checkRole } = require('../middleware/roleMiddleware')

// View Registrations
router.get('/', verifyToken, checkRole('admin', 'attendee'), getRegistrations)

// View Single Registration
router.get('/:id', verifyToken, checkRole('admin', 'attendee'), getRegistrationById)

// Register for Expo
router.post('/', verifyToken, checkRole('attendee'), createRegistration)

// Cancel Registration
router.put('/:id/cancel', verifyToken, checkRole('attendee', 'admin'), cancelRegistration)

// Delete Registration
router.delete('/:id', verifyToken, checkRole('admin'), deleteRegistration)

module.exports = router
