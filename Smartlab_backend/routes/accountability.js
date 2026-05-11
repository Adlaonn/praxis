const express = require('express');
const router = express.Router();
const { getAllRecords, createRecord, resolveRecord } = require('../controllers/accountabilityController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, getAllRecords);
router.post('/', authenticate, createRecord);
router.put('/:id/resolve', authenticate, resolveRecord);

module.exports = router;