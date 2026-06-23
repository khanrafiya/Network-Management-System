const express = require('express');
const router = express.Router();
const { getTrafficLogs, getTrafficStats } = require('../controllers/trafficController');
const { protect } = require('../middleware/auth');

router.get('/logs', protect, getTrafficLogs);
router.get('/stats', protect, getTrafficStats);

module.exports = router;
