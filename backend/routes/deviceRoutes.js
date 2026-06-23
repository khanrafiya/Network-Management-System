const express = require('express');
const router = express.Router();
const { getDevices, addDevice, updateDevice, deleteDevice } = require('../controllers/deviceController');
const { protect } = require('../middleware/auth');

router.route('/').get(protect, getDevices).post(protect, addDevice);
router.route('/:id').put(protect, updateDevice).delete(protect, deleteDevice);

module.exports = router;
