
let mongoose = require('mongoose');

let BoothSchema = new mongoose.Schema({

    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo',
        required: true
    },

    boothNumber: {
        type: String,
        required: true,
        trim: true
    },

    size: {
        type: String,
        enum: ['Small', 'Medium', 'Large'],
        required: true
    },

    location: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: [0, 'Booth price cannot be negative']
    },

    status: {
        type: String,
        enum: ['Available', 'Reserved', 'Occupied'],
        default: 'Available'
    },

    exhibitor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Exhibitor',
        default: null
    }

}, { timestamps: true });

BoothSchema.index(
    { expo: 1, boothNumber: 1 },
    { unique: true }
);

let BoothModel = mongoose.model('Booth', BoothSchema);

module.exports = BoothModel;
