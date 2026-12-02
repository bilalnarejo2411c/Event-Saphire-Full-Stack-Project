
let express = require('express')
let router = express.Router()

let {
    createApplication,
    getApplications,
    getApplicationById,
    approveApplication,
    rejectApplication,
    deleteApplication
} = require('../controllers/application.controller')

let { verifyToken } = require('../middleware/authMiddleware')
let { checkRole } = require('../middleware/roleMiddleware')

// View Applications
router.get('/', verifyToken, checkRole('admin', 'exhibitor'), getApplications)

// View Single Application
router.get('/:id', verifyToken, checkRole('admin', 'exhibitor'), getApplicationById)

// Submit Application
router.post('/', verifyToken, checkRole('exhibitor'), createApplication)

// Approve Application
router.put('/:id/approve', verifyToken, checkRole('admin'), approveApplication)

// Reject Application
router.put('/:id/reject', verifyToken, checkRole('admin'), rejectApplication)

// Delete Application
router.delete('/:id', verifyToken, checkRole('admin'), deleteApplication)

module.exports = router
