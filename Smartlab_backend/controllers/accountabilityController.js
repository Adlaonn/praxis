const { PrismaClient } = require('@prisma/client');
const { success, error } = require('../utils/response');
const prisma = new PrismaClient();

exports.getAllRecords = async (req, res) => {
  try {
    const records = await prisma.accountability.findMany({
      include: {
        responsibleStudent: true,
        item: true,
        reservation: true
      },
      orderBy: { created_at: 'desc' }
    });
    success(res, records);
  } catch (err) {
    error(res, err.message);
  }
};

exports.createRecord = async (req, res) => {
  try {
    const { reservation_id, responsible_student, item_id, item_description, specifics, quantity_broken, date_time_broken } = req.body;
    
    const record = await prisma.accountability.create({
      data: {
        reservation_id: parseInt(reservation_id),
        responsible_student: parseInt(responsible_student),
        item_id: parseInt(item_id),
        item_description,
        specifics,
        quantity_broken: parseInt(quantity_broken) || 1,
        date_time_broken: date_time_broken ? new Date(date_time_broken) : new Date()
      }
    });
    success(res, record, "Accountability record created", 201);
  } catch (err) {
    error(res, err.message);
  }
};

exports.resolveRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { resolution_notes, received_by } = req.body;

    const record = await prisma.accountability.update({
      where: { accountability_id: parseInt(id) },
      data: {
        resolution_status: 'RESOLVED',
        resolution_notes,
        date_replaced: new Date(),
        received_by
      }
    });
    success(res, record, "Record resolved successfully");
  } catch (err) {
    error(res, err.message);
  }
};