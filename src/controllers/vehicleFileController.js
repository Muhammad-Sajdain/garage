'use strict';

const vehicleFileService = require('../services/vehicleFileService');

const respondWithError = (res, error) => {
  const status = error.message === 'Vehicle file not found' || error.message === 'Vehicle folder not found for this company' ? 404 : 400;
  return res.status(status).json({ success: false, message: error.message });
};

const list = async (req, res) => {
  try {
    const data = await vehicleFileService.list(req.query);
    return res.json({ success: true, data });
  } catch (error) { return respondWithError(res, error); }
};

const get = async (req, res) => {
  try {
    const data = await vehicleFileService.getById(req.params.id, req.query);
    if (!data) return res.status(404).json({ success: false, message: 'Vehicle file not found' });
    return res.json({ success: true, data });
  } catch (error) { return respondWithError(res, error); }
};

const create = async (req, res) => {
  try {
    const data = await vehicleFileService.create(req.body);
    return res.status(201).json({ success: true, data });
  } catch (error) { return respondWithError(res, error); }
};

const upload = async (req, res) => {
  try {
    const data = await vehicleFileService.upload(req.body, req.file);
    return res.status(201).json({ success: true, data });
  } catch (error) { return respondWithError(res, error); }
};

const download = async (req, res) => {
  try {
    const file = await vehicleFileService.getDownload(req.params.id, req.query);
    if (!file) return res.status(404).json({ success: false, message: 'Vehicle file not found' });
    return res.download(file.path, file.record.file_name, (error) => {
      if (error && !res.headersSent) res.status(404).json({ success: false, message: 'Document file not found' });
    });
  } catch (error) { return respondWithError(res, error); }
};

const update = async (req, res) => {
  try {
    const data = await vehicleFileService.update(req.params.id, req.body);
    return res.json({ success: true, data });
  } catch (error) { return respondWithError(res, error); }
};

const remove = async (req, res) => {
  try {
    const result = await vehicleFileService.remove(req.params.id, req.query);
    return res.json(result);
  } catch (error) { return respondWithError(res, error); }
};

module.exports = { list, get, create, upload, download, update, remove };
