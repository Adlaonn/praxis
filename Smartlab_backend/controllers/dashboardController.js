const { PrismaClient } = require('@prisma/client');
const { success, error } = require('../utils/response');
const prisma = new PrismaClient();

exports.getDashboardStats = async (req, res) => {
  try {
    const [
      totalEquipment,
      pendingRequests,
      damages
    ] = await Promise.all([
      prisma.inventoryItem.count({ where: { is_active: true } }),
      prisma.reservation.count({ where: { status: 'TO_REVIEW' } }),
      prisma.accountability.count({ where: { resolution_status: 'PENDING' } })
    ]);

    const stats = {
      totalEquipment,
      pendingRequests,
      damages,
      recentActivity: [] // Can be expanded later
    };

    success(res, stats);
  } catch (err) {
    error(res, err.message);
  }
};