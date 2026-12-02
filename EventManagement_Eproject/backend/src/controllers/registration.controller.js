
let RegistrationModel = require('../models/RegistrationModel')
let ExpoModel = require('../models/ExpoModel')
let NotificationModel = require('../models/NotificationModel')
let mongoose = require('mongoose')

// Create Registration
exports.createRegistration = async (req, res) => {
    try {
        let { expo, ticketType } = req.body

        if (!expo || !ticketType) {
            return res.status(400).json({
                message: 'Expo and ticket type are required'
            })
        }

        if (!mongoose.isValidObjectId(expo)) {
            return res.status(400).json({
                message: 'Invalid Expo ID'
            })
        }

        let allowedTypes = ['General', 'VIP']

        if (!allowedTypes.includes(ticketType)) {
            return res.status(400).json({
                message: 'Invalid ticket type'
            })
        }

        let existingExpo = await ExpoModel.findById(expo)

        if (!existingExpo) {
            return res.status(404).json({
                message: 'Expo not found'
            })
        }

        let registration = await RegistrationModel.create({
            user: req.user.id,
            expo,
            ticketType
        })

        // Create Registration Notification
        try {
            await NotificationModel.create({
                user: req.user.id,
                title: 'Registration Successful',
                message: `Your registration for ${existingExpo.expoName} is confirmed.`,
                type: 'Registration',
                link: '/attendee/registrations'
            })
        } catch (notificationError) {
            console.log(
                'Registration notification error:',
                notificationError.message
            )
        }

        res.status(201).json({
            message: 'Attendee registered successfully',
            registration
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'You are already registered for this expo'
            })
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Invalid registration data',
                error: error.message
            })
        }

        res.status(500).json({
            message: 'Error registering attendee',
            error: error.message
        })
    }
}

// Get All Registrations
exports.getRegistrations = async (req, res) => {
    try {
        let filter = {}

        if (req.user.role !== 'admin') {
            filter.user = req.user.id
        }

        let registrations = await RegistrationModel.find(filter)
            .populate('user', 'name email')
            .populate('expo')

        res.status(200).json({ registrations })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching registrations',
            error: error.message
        })
    }
}

// Get Single Registration
exports.getRegistrationById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Registration ID'
            })
        }

        let filter = { _id: req.params.id }

        if (req.user.role !== 'admin') {
            filter.user = req.user.id
        }

        let registration = await RegistrationModel.findOne(filter)
            .populate('user', 'name email')
            .populate('expo')

        if (!registration) {
            return res.status(404).json({
                message: 'Registration not found'
            })
        }

        res.status(200).json({ registration })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching registration',
            error: error.message
        })
    }
}

// Cancel Registration
exports.cancelRegistration = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Registration ID'
            })
        }

        let filter = { _id: req.params.id }

        if (req.user.role !== 'admin') {
            filter.user = req.user.id
        }

        let registration = await RegistrationModel.findOneAndUpdate(
            filter,
            { status: 'Cancelled' },
            { new: true, runValidators: true }
        )

        if (!registration) {
            return res.status(404).json({
                message: 'Registration not found'
            })
        }

        res.status(200).json({
            message: 'Registration cancelled successfully',
            registration
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error cancelling registration',
            error: error.message
        })
    }
}

// Delete Registration
exports.deleteRegistration = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Registration ID'
            })
        }

        let registration = await RegistrationModel.findByIdAndDelete(
            req.params.id
        )

        if (!registration) {
            return res.status(404).json({
                message: 'Registration not found'
            })
        }

        res.status(200).json({
            message: 'Registration deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting registration',
            error: error.message
        })
    }
}
