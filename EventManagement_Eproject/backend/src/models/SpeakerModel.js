
let mongoose = require('mongoose');

let SpeakerSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, 'Speaker name is required'],
        trim: true
    },

    image: {
        type: String,
        trim: true,
        default: ''
    },

    email: {
        type: String,
        required: [true, 'Speaker email is required'],
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },

    phone: {
        type: String,
        trim: true,
        default: ''
    },

    designation: {
        type: String,
        required: [true, 'Speaker designation is required'],
        trim: true
    },

    bio: {
        type: String,
        trim: true,
        default: ''
    },

    expertise: {
        type: [String],
        default: []
    },

    expos: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Expo'
    }]

}, { timestamps: true });

let SpeakerModel = mongoose.model('Speaker', SpeakerSchema);

module.exports = SpeakerModel;
