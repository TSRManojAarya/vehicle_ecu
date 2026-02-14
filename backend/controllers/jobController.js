const asyncHandler = require('express-async-handler');
const Job = require('../models/Job');

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Private
const getJobs = asyncHandler(async (req, res) => {
    const jobs = await Job.find().populate('vehicleId');
    res.status(200).json(jobs);
});

// @desc    Set job
// @route   POST /api/jobs
// @access  Private
const setJob = asyncHandler(async (req, res) => {
    const job = await Job.create({
        vehicleId: req.body.vehicleId,
        serviceType: req.body.serviceType,
        status: req.body.status,
        technicianId: req.body.technicianId,
        description: req.body.description,
        cost: req.body.cost,
        priority: req.body.priority,
        dueDate: req.body.dueDate,
    });
    res.status(200).json(job);
});

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private
const updateJob = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id);

    if (!job) {
        res.status(400);
        throw new Error('Job not found');
    }

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });

    res.status(200).json(updatedJob);
});

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private
const deleteJob = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id);

    if (!job) {
        res.status(400);
        throw new Error('Job not found');
    }

    await job.deleteOne();

    res.status(200).json({ id: req.params.id });
});

module.exports = {
    getJobs,
    setJob,
    updateJob,
    deleteJob,
};
