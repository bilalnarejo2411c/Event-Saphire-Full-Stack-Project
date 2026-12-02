
let mongoose = require('mongoose');

let ApplicationSchema = new mongoose.Schema({

    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo',
        required: true
    },

    exhibitor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Exhibitor',
        required: true
    },

    boothSize: {
        type: String,
        enum: ['Small', 'Medium', 'Large'],
        required: true
    },

    requirements: {
        type: String
    },

    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending'
    },

    adminNote: {
        type: String
    }

}, { timestamps: true });

// One application per exhibitor for each expo
ApplicationSchema.index(
    { expo: 1, exhibitor: 1 },
    { unique: true }
);

let ApplicationModel = mongoose.model('Application', ApplicationSchema);

module.exports = ApplicationModel;
