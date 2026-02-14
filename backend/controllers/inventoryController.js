const asyncHandler = require('express-async-handler');
const InventoryItem = require('../models/InventoryItem');

// @desc    Get all inventory items
// @route   GET /api/inventory
// @access  Private
const getInventory = asyncHandler(async (req, res) => {
    const items = await InventoryItem.find();
    res.status(200).json(items);
});

// @desc    Set inventory item
// @route   POST /api/inventory
// @access  Private
const setInventoryItem = asyncHandler(async (req, res) => {
    const item = await InventoryItem.create({
        name: req.body.name,
        sku: req.body.sku,
        category: req.body.category,
        quantity: req.body.quantity,
        minLevel: req.body.minLevel,
        price: req.body.price,
        location: req.body.location,
    });
    res.status(200).json(item);
});

// @desc    Update inventory item
// @route   PUT /api/inventory/:id
// @access  Private
const updateInventoryItem = asyncHandler(async (req, res) => {
    const item = await InventoryItem.findById(req.params.id);

    if (!item) {
        res.status(400);
        throw new Error('Item not found');
    }

    const updatedItem = await InventoryItem.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });

    res.status(200).json(updatedItem);
});

// @desc    Delete inventory item
// @route   DELETE /api/inventory/:id
// @access  Private
const deleteInventoryItem = asyncHandler(async (req, res) => {
    const item = await InventoryItem.findById(req.params.id);

    if (!item) {
        res.status(400);
        throw new Error('Item not found');
    }

    await item.deleteOne();

    res.status(200).json({ id: req.params.id });
});

module.exports = {
    getInventory,
    setInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
};
