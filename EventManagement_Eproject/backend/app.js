
let express = require('express')
let mongoose = require('mongoose')
let cors = require('cors')
require('dotenv').config()

let app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Static Folder
app.use('/uploads', express.static('uploads'))

// Main Route
let mainRoute = require('./src/routes/mainRoute')
app.use('/api', mainRoute)

// Home Route
app.get('/', (req, res) => {
    res.send('EventSphere Backend is Running')
})

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully')

        let port = process.env.PORT || 3000

        app.listen(port, () => {
            console.log(`Server running on port ${port}`)
        })
    })
    .catch((e) => {
        console.log('MongoDB Connection Error:', e.message)
    })
