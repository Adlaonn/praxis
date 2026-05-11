const express = require('express');
const router = express.Router();
const { getAllInventory, createInventoryItem, getInventoryById } = require('../controllers/inventoryController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, getAllInventory);
router.post('/', authenticate, createInventoryItem);
router.get('/:id', authenticate, getInventoryById);

module.exports = router;