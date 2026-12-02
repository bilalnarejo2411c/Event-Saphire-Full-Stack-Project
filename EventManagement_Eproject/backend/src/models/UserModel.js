
let mongoose = require('mongoose');

let UserSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ['admin', 'exhibitor', 'attendee'],
        default: 'attendee'
    }

}, { timestamps: true });

let UserModel = mongoose.model('User', UserSchema);

module.exports = UserModel;
