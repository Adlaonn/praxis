const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/dashboardController');
const { authenticate } = require('../middleware/auth');

console.log('✅ Dashboard route loaded'); // Debug log

router.get('/stats', authenticate, getDashboardStats);

module.exports = router;