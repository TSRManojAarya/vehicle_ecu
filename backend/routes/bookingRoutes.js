const express = require('express');
const router = express.Router();
const {
    getBookings,
    setBooking,
    updateBooking,
    deleteBooking,
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getBookings).post(protect, setBooking);
router.route('/:id').put(protect, updateBooking).delete(protect, deleteBooking);

module.exports = router;
