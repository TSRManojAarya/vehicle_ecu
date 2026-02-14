const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Or Customer model? Frontend has both User and Customer.
    // Frontend types.ts defines Customer separately.
    customerName: { type: String, required: true },
    serviceType: String,
    date: { type: Date, required: true },
    time: String,
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
        default: 'Pending'
    },
    vehicleInfo: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
