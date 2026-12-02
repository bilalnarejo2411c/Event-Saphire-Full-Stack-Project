
let ExpoModel = require('../models/ExpoModel')
let mongoose = require('mongoose')
let fs = require('fs')
let path = require('path')

// Allowed fields for Expo
let allowedFields = [
    'expoName',
    'category',
    'description',
    'startDate',
    'endDate',
    'venue',
    'city',
    'registrationDeadline'
]

// Create Expo
exports.createExpo = async (req, res) => {
    try {
        let expoData = {}

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                expoData[field] = req.body[field]
            }
        })

        // Admin ID is assigned from verified token
        expoData.createdBy = req.user.id

        if (req.file) {
            expoData.image = req.file.filename
        }

        let expo = await ExpoModel.create(expoData)

        res.status(201).json({
            message: 'Expo created successfully',
            expo
        })
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            })
        }

        res.status(500).json({
            message: 'Error creating expo',
            error: error.message
        })
    }
}

// Get All Expos
exports.getExpos = async (req, res) => {
    try {
        let expos = await ExpoModel.find()
            .populate('createdBy', 'name email')

        res.status(200).json({ expos })
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching expos',
            error: error.message
        })
    }
}

// Get Single Expo
exports.getExpoById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Expo ID'
            })
        }

        let expo = await ExpoModel.findById(req.params.id)

        if (!expo) {
            return res.status(404).json({
                message: 'Expo not found'
            })
        }

        res.status(200).json({ expo })
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching expo',
            error: error.message
        })
    }
}

// Update Expo
exports.updateExpo = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Expo ID'
            })
        }

        let expo = await ExpoModel.findById(req.params.id)

        if (!expo) {
            return res.status(404).json({
                message: 'Expo not found'
            })
        }

        let updateData = {}

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field]
            }
        })

        if (req.body.image !== undefined) {
            updateData.image = req.body.image
        }

        if (req.body.status !== undefined) {
            updateData.status = req.body.status
        }

        if (req.file) {
            updateData.image = req.file.filename
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: 'No valid fields provided for update'
            })
        }

        let updatedExpo = await ExpoModel.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        )

        // Delete old image only after successful database update
        if (
            req.file &&
            expo.image &&
            expo.image !== req.file.filename
        ) {
            let oldImagePath = path.join('uploads', expo.image)

            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath)
            }
        }

        res.status(200).json({
            message: 'Expo updated successfully',
            expo: updatedExpo
        })
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            })
        }

        res.status(500).json({
            message: 'Error updating expo',
            error: error.message
        })
    }
}

// Delete Expo
exports.deleteExpo = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Expo ID'
            })
        }

        let expo = await ExpoModel.findById(req.params.id)

        if (!expo) {
            return res.status(404).json({
                message: 'Expo not found'
            })
        }

        await ExpoModel.findByIdAndDelete(req.params.id)

        if (expo.image) {
            let imagePath = path.join('uploads', expo.image)

            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath)
            }
        }

        res.status(200).json({
            message: 'Expo deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            message: 'Error deleting expo',
            error: error.message
        })
    }
}
