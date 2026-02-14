const asyncHandler = require('express-async-handler');
const Customer = require('../models/Customer');

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private
const getCustomers = asyncHandler(async (req, res) => {
    const customers = await Customer.find();
    res.status(200).json(customers);
});

// @desc    Set customer
// @route   POST /api/customers
// @access  Private
const setCustomer = asyncHandler(async (req, res) => {
    const customer = await Customer.create({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        address: req.body.address,
        vehicleCount: req.body.vehicleCount,
        lastVisit: req.body.lastVisit,
        status: req.body.status,
    });
    res.status(200).json(customer);
});

// @desc    Update customer
// @route   PUT /api/customers/:id
// @access  Private
const updateCustomer = asyncHandler(async (req, res) => {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
        res.status(400);
        throw new Error('Customer not found');
    }

    const updatedCustomer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });

    res.status(200).json(updatedCustomer);
});

// @desc    Delete customer
// @route   DELETE /api/customers/:id
// @access  Private
const deleteCustomer = asyncHandler(async (req, res) => {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
        res.status(400);
        throw new Error('Customer not found');
    }

    await customer.deleteOne();

    res.status(200).json({ id: req.params.id });
});

module.exports = {
    getCustomers,
    setCustomer,
    updateCustomer,
    deleteCustomer,
};
