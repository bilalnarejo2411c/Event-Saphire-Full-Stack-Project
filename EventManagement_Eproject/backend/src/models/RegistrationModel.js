
let mongoose = require('mongoose');

let RegistrationSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo',
        required: true
    },

    ticketType: {
        type: String,
        enum: ['General', 'VIP'],
        default: 'General'
    },

    status: {
        type: String,
        enum: ['Confirmed', 'Cancelled'],
        default: 'Confirmed'
    },

    registrationDate: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

RegistrationSchema.index({ user: 1, expo: 1 }, { unique: true });

let RegistrationModel = mongoose.model('Registration', RegistrationSchema);

module.exports = RegistrationModel;
