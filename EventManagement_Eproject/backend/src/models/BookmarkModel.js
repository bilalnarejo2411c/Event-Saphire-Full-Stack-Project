
let mongoose = require('mongoose');

let BookmarkSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    session: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Session',
        required: true
    }

}, { timestamps: true });

BookmarkSchema.index({ user: 1, session: 1 }, { unique: true });

let BookmarkModel = mongoose.model('Bookmark', BookmarkSchema);

module.exports = BookmarkModel;
