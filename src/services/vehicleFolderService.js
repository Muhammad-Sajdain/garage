'use strict';

const db = require('../../models');
const VehicleFolder = db.VehicleFolder;

const toId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const companyIdFrom = (payload = {}) => toId(payload.SelectcompanyId ?? payload.company_id);

const list = async ({ SelectcompanyId, company_id, vehicle_id } = {}) => {
  const companyId = companyIdFrom({ SelectcompanyId, company_id });
  if (!companyId) throw new Error('SelectcompanyId is required and must be a positive integer');
  const vehicleId = vehicle_id === undefined ? null : toId(vehicle_id);
  if (vehicle_id !== undefined && !vehicleId) throw new Error('vehicle_id must be a positive integer');
  return VehicleFolder.findAll({
    where: { company_id: companyId, is_deleted: 0, ...(vehicleId ? { vehicle_id: vehicleId } : {}) },
    order: [['id', 'DESC']],
  });
};

const getById = async (id, companyIdValue) => {
  const folderId = toId(id);
  const companyId = toId(companyIdValue);
  if (!folderId) throw new Error('Folder id must be a positive integer');
  if (!companyId) throw new Error('SelectcompanyId is required and must be a positive integer');
  return VehicleFolder.findOne({ where: { id: folderId, company_id: companyId, is_deleted: 0 } });
};

const create = async (payload = {}) => {
  const company_id = companyIdFrom(payload);
  const vehicle_id = toId(payload.vehicle_id);
  if (!company_id) throw new Error('SelectcompanyId is required and must be a positive integer');
  if (!vehicle_id) throw new Error('vehicle_id is required and must be a positive integer');
  return VehicleFolder.create({ company_id, vehicle_id, status: payload.status ?? 1, is_deleted: 0 });
};

const update = async (id, payload = {}) => {
  const company_id = companyIdFrom(payload);
  if (!company_id) throw new Error('SelectcompanyId is required and must be a positive integer');
  const folder = await getById(id, company_id);
  if (!folder) throw new Error('Vehicle folder not found');
  const changes = {};
  if (payload.vehicle_id !== undefined) {
    changes.vehicle_id = toId(payload.vehicle_id);
    if (!changes.vehicle_id) throw new Error('vehicle_id must be a positive integer');
  }
  if (payload.status !== undefined) changes.status = payload.status;
  await folder.update(changes);
  return getById(id, company_id);
};

const remove = async (id, companyIdValue) => {
  const folder = await getById(id, companyIdValue);
  if (!folder) throw new Error('Vehicle folder not found');
  await folder.update({ is_deleted: 1 });
  return { success: true, message: 'Vehicle folder deleted successfully' };
};

module.exports = { list, getById, create, update, remove };
