
let mongoose = require('mongoose');

let ExhibitorSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },

    companyName: {
        type: String,
        required: true
    },

    companyLogo: {
        type: String
    },

    contactPerson: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    industry: {
        type: String,
        required: true
    },

    website: {
        type: String
    }

}, { timestamps: true });

let ExhibitorModel = mongoose.model('Exhibitor', ExhibitorSchema);

module.exports = ExhibitorModel;
