
let SessionModel = require('../models/SessionModel');
let ExpoModel = require('../models/ExpoModel');
let SpeakerModel = require('../models/SpeakerModel');
let mongoose = require('mongoose');

// Validate Session Data
let validateSessionData = async (data) => {
    let {
        expo,
        title,
        description,
        date,
        startTime,
        endTime,
        location,
        speaker,
        capacity
    } = data;

    if (!expo || !title || !description || !date ||
        !startTime || !endTime || !location) {
        return 'All required fields must be provided';
    }

    if (typeof title !== 'string' || !title.trim() ||
        typeof description !== 'string' || !description.trim() ||
        typeof location !== 'string' || !location.trim()) {
        return 'Title, description and location cannot be empty';
    }

    if (!mongoose.isValidObjectId(expo)) {
        return 'Invalid Expo ID';
    }

    let expoData = await ExpoModel.findById(expo);

    if (!expoData) {
        return 'Expo not found';
    }

    let sessionDate = new Date(date);

    if (isNaN(sessionDate.getTime())) {
        return 'Invalid session date';
    }

    if (sessionDate < new Date(expoData.startDate) ||
        sessionDate > new Date(expoData.endDate)) {
        return 'Session date must be within Expo dates';
    }

    let timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (typeof startTime !== 'string' ||
        typeof endTime !== 'string' ||
        !timePattern.test(startTime) ||
        !timePattern.test(endTime)) {
        return 'Invalid time format. Use HH:MM';
    }

    if (startTime >= endTime) {
        return 'End time must be after start time';
    }

    if (speaker !== undefined && speaker !== null && speaker !== '') {
        if (!mongoose.isValidObjectId(speaker)) {
            return 'Invalid Speaker ID';
        }

        let speakerData = await SpeakerModel.findById(speaker);

        if (!speakerData) {
            return 'Speaker not found';
        }

        let speakerBelongsToExpo = speakerData.expos.some(
            (expoId) => expoId.toString() === expo.toString()
        );

        if (!speakerBelongsToExpo) {
            return 'Speaker is not associated with this expo';
        }
    }

    if (capacity !== undefined &&
        (!Number.isInteger(capacity) || capacity < 1)) {
        return 'Capacity must be a positive whole number';
    }

    return null;
};

// Allowed Session Fields
let allowedFields = [
    'expo',
    'title',
    'description',
    'date',
    'startTime',
    'endTime',
    'location',
    'speaker',
    'capacity'
];

// Create Session
exports.createSession = async (req, res) => {
    try {
        let sessionData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                sessionData[field] = req.body[field];
            }
        });

        let validationError = await validateSessionData(sessionData);

        if (validationError) {
            let status = validationError.includes('not found') ? 404 : 400;

            return res.status(status).json({
                message: validationError
            });
        }

        let session = await SessionModel.create(sessionData);

        res.status(201).json({
            message: 'Session created successfully',
            session
        });

    } catch (error) {
        res.status(400).json({
            message: 'Error creating session',
            error: error.message
        });
    }
};

// Get All Sessions
exports.getSessions = async (req, res) => {
    try {
        let sessions = await SessionModel.find()
            .populate('expo')
            .populate('speaker');

        res.status(200).json({
            sessions
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching sessions',
            error: error.message
        });
    }
};

// Get Single Session
exports.getSessionById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Session ID'
            });
        }

        let session = await SessionModel.findById(req.params.id)
            .populate('expo')
            .populate('speaker');

        if (!session) {
            return res.status(404).json({
                message: 'Session not found'
            });
        }

        res.status(200).json({
            session
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching session',
            error: error.message
        });
    }
};

// Update Session
exports.updateSession = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Session ID'
            });
        }

        let existingSession = await SessionModel.findById(req.params.id);

        if (!existingSession) {
            return res.status(404).json({
                message: 'Session not found'
            });
        }

        let updatedData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updatedData[field] = req.body[field];
            } else {
                updatedData[field] = existingSession[field];
            }
        });

        let validationError = await validateSessionData(updatedData);

        if (validationError) {
            let status = validationError.includes('not found') ? 404 : 400;

            return res.status(status).json({
                message: validationError
            });
        }

        let session = await SessionModel.findByIdAndUpdate(
            req.params.id,
            { $set: updatedData },
            {
                new: true,
                runValidators: true
            }
        ).populate('expo').populate('speaker');

        res.status(200).json({
            message: 'Session updated successfully',
            session
        });

    } catch (error) {
        res.status(400).json({
            message: 'Error updating session',
            error: error.message
        });
    }
};

// Delete Session
exports.deleteSession = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid Session ID'
            });
        }

        let session = await SessionModel.findByIdAndDelete(req.params.id);

        if (!session) {
            return res.status(404).json({
                message: 'Session not found'
            });
        }

        res.status(200).json({
            message: 'Session deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting session',
            error: error.message
        });
    }
};
