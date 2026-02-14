const express = require('express');
const router = express.Router();
const {
    getVehicles,
    getVehicle,
    setVehicle,
    updateVehicle,
    deleteVehicle,
} = require('../controllers/vehicleController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getVehicles).post(protect, setVehicle);
router.route('/:id').get(protect, getVehicle).put(protect, updateVehicle).delete(protect, deleteVehicle);

module.exports = router;
