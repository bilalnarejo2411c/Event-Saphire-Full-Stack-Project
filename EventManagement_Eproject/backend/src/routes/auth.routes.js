
let express = require('express')
let router = express.Router()

let { register, login } = require('../controllers/auth.controller')

// Register API
router.post('/register', register)

// Login API
router.post('/login', login)

module.exports = router
