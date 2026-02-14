const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    serviceType: {
        type: String,
        enum: ['Repair', 'Remapping', 'Cloning', 'Diagnostics'],
        required: true
    },
    status: {
        type: String,
        enum: ['Received', 'Diagnosing', 'In Progress', 'Testing', 'Completed'],
        default: 'Received'
    },
    technicianId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    description: String,
    cost: Number,
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    dueDate: Date,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Job', jobSchema);
