
let express = require('express')
let router = express.Router()

let authRoutes = require('./auth.routes')
let expoRoutes = require('./expo.routes')
let exhibitorRoutes = require('./exhibitor.routes')
let applicationRoutes = require('./application.routes')
let boothRoutes = require('./booth.routes')
let sessionRoutes = require('./session.routes')
let speakerRoutes = require('./speaker.routes')
let registrationRoutes = require('./registration.routes')
let bookmarkRoutes = require('./bookmark.routes')
let feedbackRoutes = require('./feedback.routes')
let notificationRoutes = require('./notification.routes')

// Main Routes
router.use('/auth', authRoutes)
router.use('/expos', expoRoutes)
router.use('/exhibitors', exhibitorRoutes)
router.use('/applications', applicationRoutes)
router.use('/booths', boothRoutes)
router.use('/sessions', sessionRoutes)
router.use('/speakers', speakerRoutes)
router.use('/registrations', registrationRoutes)
router.use('/bookmarks', bookmarkRoutes)
router.use('/feedback', feedbackRoutes)
router.use('/notifications', notificationRoutes)

module.exports = router
