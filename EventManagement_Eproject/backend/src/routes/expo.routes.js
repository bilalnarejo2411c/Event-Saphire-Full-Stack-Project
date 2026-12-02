let { uploadSingle } = require('../middleware/uploadMiddleware')
let express = require('express')
let router = express.Router()

let {
    createExpo,
    getExpos,
    getExpoById,
    updateExpo,
    deleteExpo
} = require('../controllers/expo.controller')

let { verifyToken } = require('../middleware/authMiddleware')
let { checkRole } = require('../middleware/roleMiddleware')

// View Expos
router.get('/', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), getExpos)

// View Single Expo
router.get('/:id', verifyToken, checkRole('admin', 'exhibitor', 'attendee'), getExpoById)

// Create Expo
router.post('/', verifyToken, checkRole('admin'), uploadSingle, createExpo)

// Update Expo
router.put('/:id', verifyToken, checkRole('admin'), uploadSingle, updateExpo)

// Delete Expo
router.delete('/:id', verifyToken, checkRole('admin'), deleteExpo)

module.exports = router
