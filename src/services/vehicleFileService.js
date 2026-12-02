'use strict';

const db = require('../../models');
const VehicleFile = db.VehicleFile;
const VehicleFolder = db.VehicleFolder;
const fs = require('fs/promises');
const path = require('path');
const fileStorageRoot = path.resolve(__dirname, '../../uploads/vehicle_files');

const toId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const getScope = ({ SelectcompanyId, company_id, folder_id } = {}) => {
  const companyId = toId(SelectcompanyId ?? company_id);
  const folderId = toId(folder_id);
  if (!companyId) throw new Error('SelectcompanyId is required and must be a positive integer');
  if (!folderId) throw new Error('folder_id is required and must be a positive integer');
  return { companyId, folderId };
};

const ensureFolder = async (companyId, folderId) => {
  const folder = await VehicleFolder.findOne({
    where: { id: folderId, company_id: companyId, is_deleted: 0 },
  });
  if (!folder) throw new Error('Vehicle folder not found for this company');
  return folder;
};

const list = async (filters = {}) => {
  const { companyId, folderId } = getScope(filters);
  await ensureFolder(companyId, folderId);
  const records = await VehicleFile.findAll({
    where: { company_id: companyId, folder_id: folderId, is_deleted: 0 },
    order: [['id', 'DESC']],
  });
  return Promise.all(records.map(async (record) => {
    let size = null;
    try {
      const details = await fs.stat(path.join(fileStorageRoot, String(companyId), String(folderId), String(record.id)));
      size = details.size;
    } catch {}
    return { ...record.toJSON(), size };
  }));
};

const getById = async (id, scope = {}) => {
  const fileId = toId(id);
  if (!fileId) throw new Error('File id must be a positive integer');
  const { companyId, folderId } = getScope(scope);
  return VehicleFile.findOne({
    where: { id: fileId, company_id: companyId, folder_id: folderId, is_deleted: 0 },
  });
};

const create = async (payload = {}) => {
  const { companyId, folderId } = getScope(payload);
  await ensureFolder(companyId, folderId);
  const vehicleId = toId(payload.vehicle_id);
  if (!vehicleId) throw new Error('vehicle_id is required and must be a positive integer');
  const fileName = typeof payload.file_name === 'string' ? payload.file_name.trim() : '';
  if (!fileName) throw new Error('file_name is required');
  return VehicleFile.create({
    folder_id: folderId,
    company_id: companyId,
    vehicle_id: vehicleId,
    file_name: fileName,
    status: payload.status ?? 1,
    is_deleted: 0,
  });
};

const upload = async (payload = {}, uploadedFile) => {
  if (!uploadedFile?.buffer) throw new Error('A document file is required');
  const { companyId, folderId } = getScope(payload);
  const folder = await ensureFolder(companyId, folderId);
  const fileName = path.basename(String(uploadedFile.originalname ?? '').replace(/\\/g, '/')).trim();
  if (!fileName) throw new Error('file_name is required');
  const record = await VehicleFile.create({
    folder_id: folderId,
    company_id: companyId,
    vehicle_id: folder.vehicle_id,
    file_name: fileName,
    status: 1,
    is_deleted: 0,
  });
  const folderPath = path.join(fileStorageRoot, String(companyId), String(folderId));
  try {
    await fs.mkdir(folderPath, { recursive: true });
    await fs.writeFile(path.join(folderPath, String(record.id)), uploadedFile.buffer, { flag: 'wx' });
    return record;
  } catch (error) {
    await record.update({ is_deleted: 1 });
    throw error;
  }
};

const getDownload = async (id, scope = {}) => {
  const record = await getById(id, scope);
  if (!record) return null;
  return {
    record,
    path: path.join(fileStorageRoot, String(record.company_id), String(record.folder_id), String(record.id)),
  };
};

const update = async (id, payload = {}) => {
  const { companyId, folderId } = getScope(payload);
  const file = await getById(id, { SelectcompanyId: companyId, folder_id: folderId });
  if (!file) throw new Error('Vehicle file not found');
  const changes = {};
  if (payload.file_name !== undefined) {
    const fileName = typeof payload.file_name === 'string' ? payload.file_name.trim() : '';
    if (!fileName) throw new Error('file_name cannot be empty');
    changes.file_name = fileName;
  }
  if (payload.status !== undefined) changes.status = payload.status;
  if (payload.vehicle_id !== undefined) {
    changes.vehicle_id = toId(payload.vehicle_id);
    if (!changes.vehicle_id) throw new Error('vehicle_id must be a positive integer');
  }
  await file.update(changes);
  return getById(id, { SelectcompanyId: companyId, folder_id: folderId });
};

const remove = async (id, scope = {}) => {
  const file = await getById(id, scope);
  if (!file) throw new Error('Vehicle file not found');
  await file.update({ is_deleted: 1 });
  await fs.unlink(path.join(fileStorageRoot, String(file.company_id), String(file.folder_id), String(file.id))).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
  });
  return { success: true, message: 'Vehicle file deleted successfully' };
};

module.exports = { list, getById, create, upload, getDownload, update, remove };
