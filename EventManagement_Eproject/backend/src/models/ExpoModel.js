
let mongoose = require('mongoose');

let ExpoSchema = new mongoose.Schema({

    expoName: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: ['Technology', 'Fashion', 'Automobile', 'Education', 'Food & Beverage', 'Other'],
        required: true
    },

    description: {
        type: String,
        required: true
    },

    startDate: {
        type: Date,
        required: true
    },

    endDate: {
        type: Date,
        required: true
    },

    venue: {
        type: String,
        required: true
    },

    city: {
        type: String,
        required: true
    },

    image: {
        type: String
    },

    registrationDeadline: {
        type: Date
    },

    status: {
        type: String,
        enum: ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'],
        default: 'Upcoming'
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }

}, { timestamps: true });

let ExpoModel = mongoose.model('Expo', ExpoSchema);

module.exports = ExpoModel;
