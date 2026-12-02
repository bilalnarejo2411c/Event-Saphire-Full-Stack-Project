
let mongoose = require('mongoose');

let SessionSchema = new mongoose.Schema({

    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo',
        required: [true, 'Expo is required']
    },

    title: {
        type: String,
        required: [true, 'Session title is required'],
        trim: true
    },

    description: {
        type: String,
        required: [true, 'Session description is required'],
        trim: true
    },

    date: {
        type: Date,
        required: [true, 'Session date is required'],
        validate: {
            validator: function(value) {
                return !isNaN(value.getTime());
            },
            message: 'Invalid session date'
        }
    },

    startTime: {
        type: String,
        required: [true, 'Start time is required'],
        match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Invalid start time. Use HH:MM format']
    },

    endTime: {
        type: String,
        required: [true, 'End time is required'],
        match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Invalid end time. Use HH:MM format']
    },

    location: {
        type: String,
        required: [true, 'Session location is required'],
        trim: true
    },

    speaker: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Speaker',
        default: null
    },

    capacity: {
        type: Number,
        min: [1, 'Capacity must be at least 1'],
        validate: {
            validator: function(value) {
                return value === undefined || Number.isInteger(value);
            },
            message: 'Capacity must be a whole number'
        }
    }

}, { timestamps: true });

let SessionModel = mongoose.model('Session', SessionSchema);

module.exports = SessionModel;
