const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    vin: { type: String, required: true, unique: true },
    plateNumber: { type: String, required: true },
    status: {
        type: String,
        enum: ['Available', 'In Use', 'Under Maintenance', 'Retired'],
        default: 'Available'
    },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Or String if just referencing an ID not in DB for now, but better to ref User
    imageUrl: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Vehicle', vehicleSchema);
