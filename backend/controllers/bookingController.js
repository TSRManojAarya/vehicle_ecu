const asyncHandler = require('express-async-handler');
const Booking = require('../models/Booking');

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private
const getBookings = asyncHandler(async (req, res) => {
    const bookings = await Booking.find();
    res.status(200).json(bookings);
});

// @desc    Set booking
// @route   POST /api/bookings
// @access  Private
const setBooking = asyncHandler(async (req, res) => {
    const booking = await Booking.create({
        customerName: req.body.customerName,
        serviceType: req.body.serviceType,
        date: req.body.date,
        time: req.body.time,
        status: req.body.status,
        vehicleInfo: req.body.vehicleInfo,
    });
    res.status(200).json(booking);
});

// @desc    Update booking
// @route   PUT /api/bookings/:id
// @access  Private
const updateBooking = asyncHandler(async (req, res) => {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
        res.status(400);
        throw new Error('Booking not found');
    }

    const updatedBooking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });

    res.status(200).json(updatedBooking);
});

// @desc    Delete booking
// @route   DELETE /api/bookings/:id
// @access  Private
const deleteBooking = asyncHandler(async (req, res) => {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
        res.status(400);
        throw new Error('Booking not found');
    }

    await booking.deleteOne();

    res.status(200).json({ id: req.params.id });
});

module.exports = {
    getBookings,
    setBooking,
    updateBooking,
    deleteBooking,
};
