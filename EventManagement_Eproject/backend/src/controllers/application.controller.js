
let ApplicationModel = require('../models/ApplicationModel')
let ExhibitorModel = require('../models/ExhibitorModel')
let ExpoModel = require('../models/ExpoModel')
let NotificationModel = require('../models/NotificationModel')
let mongoose = require('mongoose')

// Create Application
exports.createApplication = async (req, res) => {
    try {
        let { expo, boothSize, requirements } = req.body

        if (!expo || !boothSize) {
            return res.status(400).json({
                message: 'Expo and booth size are required'
            })
        }

        if (!mongoose.isValidObjectId(expo)) {
            return res.status(400).json({
                message: 'Invalid Expo ID'
            })
        }

        let allowedSizes = ['Small', 'Medium', 'Large']

        if (!allowedSizes.includes(boothSize)) {
            return res.status(400).json({
                message: 'Invalid booth size'
            })
        }

        let existingExpo = await ExpoModel.findById(expo)

        if (!existingExpo) {
            return res.status(404).json({
                message: 'Expo not found'
            })
        }

        let exhibitor = await ExhibitorModel.findOne({
            user: req.user.id
        })

        if (!exhibitor) {
            return res.status(404).json({
                message: 'Please create your exhibitor profile first'
            })
        }

        let existingApplication = await ApplicationModel.findOne({
            expo: expo,
            exhibitor: exhibitor._id
        })

        if (existingApplication) {
            return res.status(409).json({
                message: 'You have already applied for this expo'
            })
        }

        let application = await ApplicationModel.create({
            expo,
            exhibitor: exhibitor._id,
            boothSize,
            requirements
        })

        res.status(201).json({
            message: 'Application submitted successfully',
            application
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'You have already applied for this expo'
            })
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Invalid application data',
                error: error.message
            })
        }

        res.status(500).json({
            message: 'Error submitting application',
            error: error.message
        })
    }
}

// Get All Applications
exports.getApplications = async (req, res) => {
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

        let applications = await ApplicationModel.find(filter)
            .populate('expo')
            .populate('exhibitor')

        res.status(200).json({ applications })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching applications',
            error: error.message
        })
    }
}

// Get Single Application
exports.getApplicationById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Application ID'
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

        let application = await ApplicationModel.findOne(filter)
            .populate('expo')
            .populate('exhibitor')

        if (!application) {
            return res.status(404).json({
                message: 'Application not found'
            })
        }

        res.status(200).json({ application })

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching application',
            error: error.message
        })
    }
}

// Approve Application
exports.approveApplication = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Application ID'
            })
        }

        let existingApplication = await ApplicationModel.findById(
            req.params.id
        )

        if (!existingApplication) {
            return res.status(404).json({
                message: 'Application not found'
            })
        }

        let wasAlreadyApproved = existingApplication.status === 'Approved'

        let application = await ApplicationModel.findByIdAndUpdate(
            req.params.id,
            { status: 'Approved' },
            { new: true, runValidators: true }
        )

        if (!wasAlreadyApproved) {
            try {
                let exhibitor = await ExhibitorModel.findById(
                    application.exhibitor
                )

                if (exhibitor) {
                    let expo = await ExpoModel.findById(application.expo)

                    await NotificationModel.create({
                        user: exhibitor.user,
                        title: 'Application Approved',
                        message: `Your application for ${expo ? expo.expoName : 'the expo'} has been approved.`,
                        type: 'Application',
                        link: '/exhibitor/applications'
                    })
                }

            } catch (notificationError) {
                console.log(
                    'Application approval notification error:',
                    notificationError.message
                )
            }
        }

        res.status(200).json({
            message: 'Application approved successfully',
            application
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error approving application',
            error: error.message
        })
    }
}

// Reject Application
exports.rejectApplication = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Application ID'
            })
        }

        let existingApplication = await ApplicationModel.findById(
            req.params.id
        )

        if (!existingApplication) {
            return res.status(404).json({
                message: 'Application not found'
            })
        }

        let wasAlreadyRejected = existingApplication.status === 'Rejected'

        let application = await ApplicationModel.findByIdAndUpdate(
            req.params.id,
            { status: 'Rejected' },
            { new: true, runValidators: true }
        )

        if (!wasAlreadyRejected) {
            try {
                let exhibitor = await ExhibitorModel.findById(
                    application.exhibitor
                )

                if (exhibitor) {
                    let expo = await ExpoModel.findById(application.expo)

                    await NotificationModel.create({
                        user: exhibitor.user,
                        title: 'Application Rejected',
                        message: `Your application for ${expo ? expo.expoName : 'the expo'} has been rejected.`,
                        type: 'Application',
                        link: '/exhibitor/applications'
                    })
                }

            } catch (notificationError) {
                console.log(
                    'Application rejection notification error:',
                    notificationError.message
                )
            }
        }

        res.status(200).json({
            message: 'Application rejected successfully',
            application
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error rejecting application',
            error: error.message
        })
    }
}

// Delete Application
exports.deleteApplication = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Application ID'
            })
        }

        let application = await ApplicationModel.findByIdAndDelete(
            req.params.id
        )

        if (!application) {
            return res.status(404).json({
                message: 'Application not found'
            })
        }

        res.status(200).json({
            message: 'Application deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting application',
            error: error.message
        })
    }
}
