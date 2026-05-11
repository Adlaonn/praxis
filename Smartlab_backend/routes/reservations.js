const express = require('express');
const router = express.Router();
const { getAllReservations } = require('../controllers/reservationController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, getAllReservations);

module.exports = router;