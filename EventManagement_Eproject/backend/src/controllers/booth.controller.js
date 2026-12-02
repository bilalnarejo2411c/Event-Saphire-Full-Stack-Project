
let BoothModel = require('../models/BoothModel')
let ExhibitorModel = require('../models/ExhibitorModel')
let ExpoModel = require('../models/ExpoModel')
let ApplicationModel = require('../models/ApplicationModel')
let mongoose = require('mongoose')

// Create Booth
exports.createBooth = async (req, res) => {
    try {
        let { expo, boothNumber, size, location, price } = req.body

        if (!expo || !boothNumber || !size || !location || price === undefined) {
            return res.status(400).json({
                message: 'All booth fields are required'
            })
        }

        if (!mongoose.isValidObjectId(expo)) {
            return res.status(400).json({
                message: 'Invalid Expo ID'
            })
        }

        let existingExpo = await ExpoModel.findById(expo)

        if (!existingExpo) {
            return res.status(404).json({
                message: 'Expo not found'
            })
        }

        if (!['Small', 'Medium', 'Large'].includes(size)) {
            return res.status(400).json({
                message: 'Invalid booth size'
            })
        }

        if (typeof boothNumber !== 'string' || !boothNumber.trim()) {
            return res.status(400).json({
                message: 'Invalid booth number'
            })
        }

        if (typeof location !== 'string' || !location.trim()) {
            return res.status(400).json({
                message: 'Invalid booth location'
            })
        }

        if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
            return res.status(400).json({
                message: 'Booth price must be a valid non-negative number'
            })
        }

        let booth = await BoothModel.create({
            expo,
            boothNumber: boothNumber.trim(),
            size,
            location: location.trim(),
            price
        })

        res.status(201).json({
            message: 'Booth created successfully',
            booth
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'This booth number already exists for this expo'
            })
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Invalid booth data',
                error: error.message
            })
        }

        res.status(500).json({
            message: 'Error creating booth',
            error: error.message
        })
    }
}

// Get All Booths
exports.getBooths = async (req, res) => {
    try {
        let filter = {}

        if (req.user.role !== 'admin') {
            let exhibitor = await ExhibitorModel.findOne({
                user: req.user.id
            })

            if (!exhibitor) {
                return res.status(404).json({
                    message: 'Exhibitor profile not found'
                })
            }

            filter.exhibitor = exhibitor._id
        }

        let booths = await BoothModel.find(filter)
            .populate('expo')
            .populate('exhibitor')

        res.status(200).json({ booths })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching booths',
            error: error.message
        })
    }
}

// Get Booth By ID
exports.getBoothById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Booth ID'
            })
        }

        let filter = { _id: req.params.id }

        if (req.user.role !== 'admin') {
            let exhibitor = await ExhibitorModel.findOne({
                user: req.user.id
            })

            if (!exhibitor) {
                return res.status(404).json({
                    message: 'Exhibitor profile not found'
                })
            }

            filter.exhibitor = exhibitor._id
        }

        let booth = await BoothModel.findOne(filter)
            .populate('expo')
            .populate('exhibitor')

        if (!booth) {
            return res.status(404).json({
                message: 'Booth not found'
            })
        }

        res.status(200).json({ booth })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching booth',
            error: error.message
        })
    }
}

// Update Booth
exports.updateBooth = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Booth ID'
            })
        }

        let existingBooth = await BoothModel.findById(req.params.id)

        if (!existingBooth) {
            return res.status(404).json({
                message: 'Booth not found'
            })
        }

        let allowedFields = [
            'expo',
            'boothNumber',
            'size',
            'location',
            'price'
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

        // Expo cannot be changed after allocation
        if (
            updateData.expo !== undefined &&
            existingBooth.status !== 'Available'
        ) {
            return res.status(400).json({
                message: 'Expo cannot be changed after booth allocation'
            })
        }

        if (updateData.expo !== undefined) {
            if (!mongoose.isValidObjectId(updateData.expo)) {
                return res.status(400).json({
                    message: 'Invalid Expo ID'
                })
            }

            let existingExpo = await ExpoModel.findById(updateData.expo)

            if (!existingExpo) {
                return res.status(404).json({
                    message: 'Expo not found'
                })
            }
        }

        if (
            updateData.size !== undefined &&
            !['Small', 'Medium', 'Large'].includes(updateData.size)
        ) {
            return res.status(400).json({
                message: 'Invalid booth size'
            })
        }

        if (
            updateData.boothNumber !== undefined &&
            (typeof updateData.boothNumber !== 'string' || !updateData.boothNumber.trim())
        ) {
            return res.status(400).json({
                message: 'Invalid booth number'
            })
        }

        if (updateData.boothNumber !== undefined) {
            updateData.boothNumber = updateData.boothNumber.trim()
        }

        if (
            updateData.location !== undefined &&
            (typeof updateData.location !== 'string' || !updateData.location.trim())
        ) {
            return res.status(400).json({
                message: 'Invalid booth location'
            })
        }

        if (updateData.location !== undefined) {
            updateData.location = updateData.location.trim()
        }

        if (
            updateData.price !== undefined &&
            (typeof updateData.price !== 'number' ||
            !Number.isFinite(updateData.price) ||
            updateData.price < 0)
        ) {
            return res.status(400).json({
                message: 'Booth price must be a valid non-negative number'
            })
        }

        let updatedBooth = await BoothModel.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            { new: true, runValidators: true }
        )

        res.status(200).json({
            message: 'Booth updated successfully',
            booth: updatedBooth
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'This booth number already exists for this expo'
            })
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Invalid booth data',
                error: error.message
            })
        }

        res.status(500).json({
            message: 'Error updating booth',
            error: error.message
        })
    }
}

// Delete Booth
exports.deleteBooth = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Booth ID'
            })
        }

        let booth = await BoothModel.findByIdAndDelete(req.params.id)

        if (!booth) {
            return res.status(404).json({
                message: 'Booth not found'
            })
        }

        res.status(200).json({
            message: 'Booth deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting booth',
            error: error.message
        })
    }
}

// Allocate Booth
exports.allocateBooth = async (req, res) => {
    try {
        let { exhibitor } = req.body

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Booth ID'
            })
        }

        if (!exhibitor) {
            return res.status(400).json({
                message: 'Exhibitor ID is required'
            })
        }

        if (!mongoose.isValidObjectId(exhibitor)) {
            return res.status(400).json({
                message: 'Invalid Exhibitor ID'
            })
        }

        let existingExhibitor = await ExhibitorModel.findById(exhibitor)

        if (!existingExhibitor) {
            return res.status(404).json({
                message: 'Exhibitor not found'
            })
        }

        let existingBooth = await BoothModel.findById(req.params.id)

        if (!existingBooth) {
            return res.status(404).json({
                message: 'Booth not found'
            })
        }

        let approvedApplication = await ApplicationModel.findOne({
            expo: existingBooth.expo,
            exhibitor,
            status: 'Approved'
        })

        if (!approvedApplication) {
            return res.status(403).json({
                message: 'Exhibitor does not have an approved application for this expo'
            })
        }

        // Atomic allocation: only one request can allocate an available booth
        let booth = await BoothModel.findOneAndUpdate(
            {
                _id: req.params.id,
                status: 'Available',
                exhibitor: null
            },
            {
                $set: {
                    exhibitor,
                    status: 'Occupied'
                }
            },
            {
                new: true,
                runValidators: true
            }
        )

        if (!booth) {
            return res.status(409).json({
                message: 'Booth is not available for allocation'
            })
        }

        res.status(200).json({
            message: 'Booth allocated successfully',
            booth
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error allocating booth',
            error: error.message
        })
    }
}
