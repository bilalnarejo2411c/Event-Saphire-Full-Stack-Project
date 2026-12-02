
let SpeakerModel = require('../models/SpeakerModel')
let ExpoModel = require('../models/ExpoModel')
let mongoose = require('mongoose')

// Validate Speaker Data
let validateSpeakerData = async (data) => {
    let { name, email, designation, expos, image, phone, bio, expertise } = data

    if (!name || !email || !designation) {
        return 'Name, email and designation are required'
    }

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof designation !== 'string' ||
        !name.trim() ||
        !email.trim() ||
        !designation.trim()
    ) {
        return 'Invalid speaker data'
    }

   let emailPattern = /^\S+@\S+\.\S+$/

    if (!emailPattern.test(email.trim())) {
        return 'Please enter a valid email'
    }

    if (image !== undefined && typeof image !== 'string') {
        return 'Image must be a string'
    }

    if (phone !== undefined && typeof phone !== 'string') {
        return 'Phone must be a string'
    }

    if (bio !== undefined && typeof bio !== 'string') {
        return 'Bio must be a string'
    }

    if (expertise !== undefined) {
        if (
            !Array.isArray(expertise) ||
            !expertise.every(item => typeof item === 'string' && item.trim())
        ) {
            return 'Expertise must be an array of valid strings'
        }
    }

    if (expos !== undefined) {
        if (!Array.isArray(expos)) {
            return 'Expos must be an array'
        }

        let uniqueExpos = [...new Set(expos.map(id => id.toString()))]

        if (uniqueExpos.length !== expos.length) {
            return 'Duplicate Expo IDs are not allowed'
        }

        for (let expo of expos) {
            if (!mongoose.isValidObjectId(expo)) {
                return 'Invalid Expo ID'
            }

            let expoExists = await ExpoModel.findById(expo)

            if (!expoExists) {
                return 'Expo not found'
            }
        }
    }

    return null
}

// Allowed Speaker Fields
let allowedFields = [
    'name',
    'image',
    'email',
    'phone',
    'designation',
    'bio',
    'expertise',
    'expos'
]

// Create Speaker
exports.createSpeaker = async (req, res) => {
    try {
        let speakerData = {}

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                speakerData[field] = req.body[field]
            }
        })

        if (speakerData.email) {
            speakerData.email = speakerData.email.trim().toLowerCase()
        }

        let validationError = await validateSpeakerData(speakerData)

        if (validationError) {
            let status = validationError === 'Expo not found' ? 404 : 400

            return res.status(status).json({
                message: validationError
            })
        }

        let existingSpeaker = await SpeakerModel.findOne({
            email: speakerData.email
        })

        if (existingSpeaker) {
            return res.status(409).json({
                message: 'Speaker email already exists'
            })
        }

        let speaker = await SpeakerModel.create(speakerData)

        res.status(201).json({
            message: 'Speaker added successfully',
            speaker
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Speaker email already exists'
            })
        }

        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid speaker data',
                error: error.message
            })
        }

        res.status(500).json({
            message: 'Error adding speaker',
            error: error.message
        })
    }
}

// Get All Speakers
exports.getSpeakers = async (req, res) => {
    try {
        let speakers = await SpeakerModel.find().populate('expos')

        res.status(200).json({ speakers })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching speakers',
            error: error.message
        })
    }
}

// Get Single Speaker
exports.getSpeakerById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid speaker ID'
            })
        }

        let speaker = await SpeakerModel.findById(req.params.id)
            .populate('expos')

        if (!speaker) {
            return res.status(404).json({
                message: 'Speaker not found'
            })
        }

        res.status(200).json({ speaker })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching speaker',
            error: error.message
        })
    }
}

// Update Speaker
exports.updateSpeaker = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid speaker ID'
            })
        }

        let existingSpeaker = await SpeakerModel.findById(req.params.id)

        if (!existingSpeaker) {
            return res.status(404).json({
                message: 'Speaker not found'
            })
        }

        let updatedData = {}

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updatedData[field] = req.body[field]
            }
        })

        if (Object.keys(updatedData).length === 0) {
            return res.status(400).json({
                message: 'No valid fields provided for update'
            })
        }

        if (updatedData.email !== undefined) {
            updatedData.email = updatedData.email.trim().toLowerCase()
        }

        let validationData = {
            name: updatedData.name === undefined ? existingSpeaker.name : updatedData.name,
            email: updatedData.email === undefined ? existingSpeaker.email : updatedData.email,
            designation: updatedData.designation === undefined ? existingSpeaker.designation : updatedData.designation,
            expos: updatedData.expos === undefined ? existingSpeaker.expos : updatedData.expos,
            image: updatedData.image === undefined ? existingSpeaker.image : updatedData.image,
            phone: updatedData.phone === undefined ? existingSpeaker.phone : updatedData.phone,
            bio: updatedData.bio === undefined ? existingSpeaker.bio : updatedData.bio,
            expertise: updatedData.expertise === undefined ? existingSpeaker.expertise : updatedData.expertise
        }

        let validationError = await validateSpeakerData(validationData)

        if (validationError) {
            let status = validationError === 'Expo not found' ? 404 : 400

            return res.status(status).json({
                message: validationError
            })
        }

        if (updatedData.email !== undefined) {
            let duplicateEmail = await SpeakerModel.findOne({
                email: updatedData.email,
                _id: { $ne: req.params.id }
            })

            if (duplicateEmail) {
                return res.status(409).json({
                    message: 'Speaker email already exists'
                })
            }
        }

        let speaker = await SpeakerModel.findByIdAndUpdate(
            req.params.id,
            { $set: updatedData },
            {
                new: true,
                runValidators: true
            }
        )

        res.status(200).json({
            message: 'Speaker updated successfully',
            speaker
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Speaker email already exists'
            })
        }

        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid speaker data',
                error: error.message
            })
        }

        res.status(500).json({
            message: 'Error updating speaker',
            error: error.message
        })
    }
}

// Delete Speaker
exports.deleteSpeaker = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid speaker ID'
            })
        }

        let speaker = await SpeakerModel.findByIdAndDelete(req.params.id)

        if (!speaker) {
            return res.status(404).json({
                message: 'Speaker not found'
            })
        }

        res.status(200).json({
            message: 'Speaker deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting speaker',
            error: error.message
        })
    }
}
