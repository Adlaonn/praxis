const { PrismaClient } = require('@prisma/client');
const { success, error } = require('../utils/response');
const prisma = new PrismaClient();

exports.getAllReservations = async (req, res) => {
  try {
    const reservations = await prisma.reservation.findMany({
      include: {
        reservingStudent: true,
        members: true,
        items: {
          include: { item: true }
        }
      },
      orderBy: { date_needed: 'desc' }
    });
    success(res, reservations);
  } catch (err) {
    error(res, err.message);
  }
};

// You can add more methods later: create, approve, reject, etc.