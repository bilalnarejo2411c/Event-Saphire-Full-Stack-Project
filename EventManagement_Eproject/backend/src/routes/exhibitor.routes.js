let { uploadSingle } = require('../middleware/uploadMiddleware')
let express = require('express')
let router = express.Router()

let {
    createExhibitor,
    getExhibitors,
    getExhibitorById,
    updateExhibitor,
    deleteExhibitor
} = require('../controllers/exhibitor.controller')

let { verifyToken } = require('../middleware/authMiddleware')
let { checkRole } = require('../middleware/roleMiddleware')

// View Exhibitors
router.get('/', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), getExhibitors)

// View Single Exhibitor
router.get('/:id', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), getExhibitorById)

// Create Company Profile
router.post('/', verifyToken, checkRole('exhibitor'), uploadSingle, createExhibitor)

// Update Company Profile
router.put('/:id', verifyToken, checkRole('exhibitor', 'admin'), uploadSingle, updateExhibitor)

// Delete Company Profile
router.delete('/:id', verifyToken, checkRole('admin'), deleteExhibitor)

module.exports = router
