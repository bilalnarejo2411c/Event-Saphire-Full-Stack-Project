
let ExhibitorModel = require('../models/ExhibitorModel')
let mongoose = require('mongoose')

// Validate MongoDB ID
let isValidId = (id) => {
    return mongoose.Types.ObjectId.isValid(id)
}

// Create Exhibitor Profile
exports.createExhibitor = async (req, res) => {
    try {
        let {
            companyName,
            companyLogo,
            contactPerson,
            email,
            phone,
            description,
            industry,
            website
        } = req.body

        if (!companyName || !contactPerson || !email || !phone || !industry) {
            return res.status(400).json({
                message: 'Company name, contact person, email, phone and industry are required'
            })
        }

        let existingProfile = await ExhibitorModel.findOne({
            user: req.user.id
        })

        if (existingProfile) {
            return res.status(409).json({
                message: 'You already have an exhibitor profile'
            })
        }

        let exhibitor = await ExhibitorModel.create({
            user: req.user.id,
            companyName,
            companyLogo,
            contactPerson,
            email,
            phone,
            description,
            industry,
            website
        })

        res.status(201).json({
            message: 'Exhibitor created successfully',
            exhibitor
        })

    } catch (e) {
        if (e.code === 11000) {
            return res.status(409).json({
                message: 'You already have an exhibitor profile'
            })
        }

        if (e.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Invalid exhibitor data',
                error: e.message
            })
        }

        res.status(500).json({
            message: 'Error creating exhibitor',
            error: e.message
        })
    }
}

// Get All Exhibitors
exports.getExhibitors = async (req, res) => {
    try {
        let filter = {}

        if (req.user.role !== 'admin') {
            filter.user = req.user.id
        }

        let exhibitors = await ExhibitorModel.find(filter)
            .populate('user', 'name email')

        res.status(200).json({ exhibitors })

    } catch (e) {
        res.status(500).json({
            message: 'Error fetching exhibitors',
            error: e.message
        })
    }
}

// Get Single Exhibitor
exports.getExhibitorById = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Exhibitor ID'
            })
        }

        let filter = { _id: req.params.id }

        if (req.user.role !== 'admin') {
            filter.user = req.user.id
        }

        let exhibitor = await ExhibitorModel.findOne(filter)
            .populate('user', 'name email')

        if (!exhibitor) {
            return res.status(404).json({
                message: 'Exhibitor not found'
            })
        }

        res.status(200).json({ exhibitor })

    } catch (e) {
        res.status(500).json({
            message: 'Error fetching exhibitor',
            error: e.message
        })
    }
}

// Update Exhibitor
exports.updateExhibitor = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Exhibitor ID'
            })
        }

        let allowedFields = [
            'companyName',
            'companyLogo',
            'contactPerson',
            'email',
            'phone',
            'description',
            'industry',
            'website'
        ]

        let updateData = {}

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field]
            }
        })

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: 'No valid fields provided for update'
            })
        }

        let filter = { _id: req.params.id }

        if (req.user.role !== 'admin') {
            filter.user = req.user.id
        }

        let updatedExhibitor = await ExhibitorModel.findOneAndUpdate(
            filter,
            { $set: updateData },
            { new: true, runValidators: true }
        )

        if (!updatedExhibitor) {
            return res.status(404).json({
                message: 'Exhibitor not found'
            })
        }

        res.status(200).json({
            message: 'Exhibitor updated successfully',
            exhibitor: updatedExhibitor
        })

    } catch (e) {
        if (e.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Invalid exhibitor data',
                error: e.message
            })
        }

        res.status(500).json({
            message: 'Error updating exhibitor',
            error: e.message
        })
    }
}

// Delete Exhibitor
exports.deleteExhibitor = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Exhibitor ID'
            })
        }

        let exhibitor = await ExhibitorModel.findByIdAndDelete(req.params.id)

        if (!exhibitor) {
            return res.status(404).json({
                message: 'Exhibitor not found'
            })
        }

        res.status(200).json({
            message: 'Exhibitor deleted successfully'
        })

    } catch (e) {
        res.status(500).json({
            message: 'Error deleting exhibitor',
            error: e.message
        })
    }
}
