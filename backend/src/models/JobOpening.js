const mongoose = require('mongoose');

const jobOpeningSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Contract', 'Internship'],
        default: 'Full-time'
    },
    description: {
        type: String,
        required: true
    },
    requirements: [String],
    salary: {
        type: String
    },
    isActive: {
        type: Boolean,
        default: true
    },
    postedDate: {
        type: Date,
        default: Date.now
    },
    applyLink: {
        type: String
    }
});

const JobOpening = mongoose.model('JobOpening', jobOpeningSchema);
module.exports = JobOpening;
