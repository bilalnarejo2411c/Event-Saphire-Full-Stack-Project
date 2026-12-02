
let mongoose = require('mongoose');

let NotificationSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User is required']
    },

    title: {
        type: String,
        required: [true, 'Notification title is required'],
        trim: true
    },

    message: {
        type: String,
        required: [true, 'Notification message is required'],
        trim: true
    },

    type: {
        type: String,
        enum: ['Expo', 'Application', 'Registration', 'Booth', 'General'],
        default: 'General'
    },

    isRead: {
        type: Boolean,
        default: false
    },

    link: {
        type: String,
        trim: true,
        default: ''
    }

}, { timestamps: true });

let NotificationModel = mongoose.model('Notification', NotificationSchema);

module.exports = NotificationModel;
