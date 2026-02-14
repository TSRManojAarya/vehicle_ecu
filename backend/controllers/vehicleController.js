const asyncHandler = require('express-async-handler');
const Vehicle = require('../models/Vehicle');

// @desc    Get all vehicles
// @route   GET /api/vehicles
// @access  Private
const getVehicles = asyncHandler(async (req, res) => {
    const vehicles = await Vehicle.find();
    res.status(200).json(vehicles);
});

// @desc    Get single vehicle
// @route   GET /api/vehicles/:id
// @access  Private
const getVehicle = asyncHandler(async (req, res) => {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
        res.status(404);
        throw new Error('Vehicle not found');
    }
    res.status(200).json(vehicle);
});

// @desc    Set vehicle
// @route   POST /api/vehicles
// @access  Private
const setVehicle = asyncHandler(async (req, res) => {
    if (!req.body.make || !req.body.model) {
        res.status(400);
        throw new Error('Please add make and model');
    }

    const vehicle = await Vehicle.create({
        make: req.body.make,
        model: req.body.model,
        year: req.body.year,
        vin: req.body.vin,
        plateNumber: req.body.plateNumber,
        status: req.body.status,
        ownerId: req.body.ownerId, // This might need to be resolved from a Customer lookup or req.user
        imageUrl: req.body.imageUrl,
    });

    res.status(201).json(vehicle);
});

// @desc    Update vehicle
// @route   PUT /api/vehicles/:id
// @access  Private
const updateVehicle = asyncHandler(async (req, res) => {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
        res.status(400);
        throw new Error('Vehicle not found');
    }

    const updatedVehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });

    res.status(200).json(updatedVehicle);
});

// @desc    Delete vehicle
// @route   DELETE /api/vehicles/:id
// @access  Private
const deleteVehicle = asyncHandler(async (req, res) => {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
        res.status(400);
        throw new Error('Vehicle not found');
    }

    await vehicle.deleteOne();

    res.status(200).json({ id: req.params.id });
});

module.exports = {
    getVehicles,
    getVehicle,
    setVehicle,
    updateVehicle,
    deleteVehicle,
};
