
let mongoose = require('mongoose');

let FeedbackSchema = new mongoose.Schema({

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

    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },

    comments: {
        type: String,
        required: true
    }

}, { timestamps: true });

FeedbackSchema.index({ user: 1, expo: 1 }, { unique: true });

let FeedbackModel = mongoose.model('Feedback', FeedbackSchema);

module.exports = FeedbackModel;
