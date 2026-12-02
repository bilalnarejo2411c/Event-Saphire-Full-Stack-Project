
let express = require('express')
let router = express.Router()

let {
    createBooth,
    getBooths,
    getBoothById,
    updateBooth,
    allocateBooth,
    deleteBooth
} = require('../controllers/booth.controller')

let { verifyToken } = require('../middleware/authMiddleware')
let { checkRole } = require('../middleware/roleMiddleware')

// View Booths
router.get('/', verifyToken, checkRole('admin', 'exhibitor'), getBooths)

// View Single Booth
router.get('/:id', verifyToken, checkRole('admin', 'exhibitor'), getBoothById)

// Create Booth
router.post('/', verifyToken, checkRole('admin'), createBooth)

// Update Booth
router.put('/:id', verifyToken, checkRole('admin'), updateBooth)

// Allocate Booth
router.put('/:id/allocate', verifyToken, checkRole('admin'), allocateBooth)

// Delete Booth
router.delete('/:id', verifyToken, checkRole('admin'), deleteBooth)

module.exports = router
