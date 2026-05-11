const { PrismaClient } = require('@prisma/client');
const { success, error } = require('../utils/response');
const prisma = new PrismaClient();

exports.getAllInventory = async (req, res) => {
  try {
    const items = await prisma.inventoryItem.findMany({
      where: { is_active: true },
      orderBy: { name: 'asc' }
    });
    success(res, items);
  } catch (err) {
    error(res, err.message);
  }
};

exports.getInventoryById = async (req, res) => {
  try {
    const item = await prisma.inventoryItem.findUnique({
      where: { item_id: parseInt(req.params.id) }
    });
    if (!item) return error(res, "Item not found", 404);
    success(res, item);
  } catch (err) {
    error(res, err.message);
  }
};

exports.createInventoryItem = async (req, res) => {
  try {
    const { category, name, location, amount, unit } = req.body;

    const item = await prisma.inventoryItem.create({
      data: {
        category: category.toUpperCase(),
        name,
        location,
        amount: parseFloat(amount) || 0,
        unit
      }
    });

    success(res, item, "Item created successfully", 201);
  } catch (err) {
    error(res, err.message);
  }
};