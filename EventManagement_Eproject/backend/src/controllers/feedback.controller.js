
let FeedbackModel = require('../models/FeedbackModel')
let ExpoModel = require('../models/ExpoModel')
let mongoose = require('mongoose')

// Create Feedback
exports.createFeedback = async (req, res) => {
    try {
        let { expo, rating, comments } = req.body

        if (!expo || rating === undefined || rating === null || comments === undefined) {
            return res.status(400).json({
                message: "Expo, rating and comments are required"
            })
        }

        if (!mongoose.isValidObjectId(expo)) {
            return res.status(400).json({
                message: "Invalid Expo ID"
            })
        }

        if (
            typeof comments !== 'string' ||
            !comments.trim()
        ) {
            return res.status(400).json({
                message: "Comments cannot be empty"
            })
        }

        if (
            !Number.isInteger(Number(rating)) ||
            Number(rating) < 1 ||
            Number(rating) > 5
        ) {
            return res.status(400).json({
                message: "Rating must be between 1 and 5"
            })
        }

        let existingExpo = await ExpoModel.findById(expo)

        if (!existingExpo) {
            return res.status(404).json({
                message: "Expo not found"
            })
        }

        let feedback = await FeedbackModel.create({
            user: req.user.id,
            expo: expo,
            rating: Number(rating),
            comments: comments.trim()
        })

        res.status(201).json({
            message: "Feedback submitted successfully",
            feedback
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "You have already submitted feedback for this expo"
            })
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Invalid feedback data",
                error: error.message
            })
        }

        res.status(500).json({
            message: "Error submitting feedback",
            error: error.message
        })
    }
}


// Get All Feedback
exports.getFeedbacks = async (req, res) => {
    try {
        let filter = {}

        if (req.user.role !== "admin") {
            filter.user = req.user.id
        }

        let feedbacks = await FeedbackModel.find(filter)
            .populate('user', 'name email')
            .populate('expo')

        res.status(200).json({ feedbacks })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching feedback',
            error: error.message
        })
    }
}


// Get Feedback By ID
exports.getFeedbackById = async (req, res) => {
    try {
        let id = req.params.id

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid Feedback ID"
            })
        }

        let filter = { _id: id }

        if (req.user.role !== "admin") {
            filter.user = req.user.id
        }

        let feedback = await FeedbackModel.findOne(filter)
            .populate('user', 'name email')
            .populate('expo')

        if (!feedback) {
            return res.status(404).json({
                message: 'Feedback not found'
            })
        }

        res.status(200).json({ feedback })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching feedback',
            error: error.message
        })
    }
}


// Update Feedback
exports.updateFeedback = async (req, res) => {
    try {
        let id = req.params.id

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid Feedback ID"
            })
        }

        let updateData = {}
        let { rating, comments } = req.body

        if (rating !== undefined) {
            if (
                !Number.isInteger(Number(rating)) ||
                Number(rating) < 1 ||
                Number(rating) > 5
            ) {
                return res.status(400).json({
                    message: "Rating must be between 1 and 5"
                })
            }

            updateData.rating = Number(rating)
        }

        if (comments !== undefined) {
            if (
                typeof comments !== 'string' ||
                !comments.trim()
            ) {
                return res.status(400).json({
                    message: "Comments cannot be empty"
                })
            }

            updateData.comments = comments.trim()
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update"
            })
        }

        let filter = { _id: id }

        if (req.user.role !== "admin") {
            filter.user = req.user.id
        }

        let feedback = await FeedbackModel.findOneAndUpdate(
            filter,
            updateData,
            { new: true, runValidators: true }
        )

        if (!feedback) {
            return res.status(404).json({
                message: 'Feedback not found'
            })
        }

        res.status(200).json({
            message: 'Feedback updated successfully',
            feedback
        })

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Invalid feedback data",
                error: error.message
            })
        }

        res.status(500).json({
            message: 'Error updating feedback',
            error: error.message
        })
    }
}


// Delete Feedback
exports.deleteFeedback = async (req, res) => {
    try {
        let id = req.params.id

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid Feedback ID"
            })
        }

        let filter = { _id: id }

        if (req.user.role !== "admin") {
            filter.user = req.user.id
        }

        let feedback = await FeedbackModel.findOneAndDelete(filter)

        if (!feedback) {
            return res.status(404).json({
                message: 'Feedback not found'
            })
        }

        res.status(200).json({
            message: 'Feedback deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting feedback',
            error: error.message
        })
    }
}
