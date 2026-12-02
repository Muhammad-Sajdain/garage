'use strict';

const vehicleFolderService = require('../services/vehicleFolderService');

const respondWithError = (res, error) => {
  const status = error.message === 'Vehicle folder not found' ? 404 : 400;
  return res.status(status).json({ success: false, message: error.message });
};

const list = async (req, res) => {
  try {
    const data = await vehicleFolderService.list(req.query);
    return res.json({ success: true, data });
  } catch (error) { return respondWithError(res, error); }
};

const get = async (req, res) => {
  try {
    const data = await vehicleFolderService.getById(req.params.id, req.query.SelectcompanyId ?? req.query.company_id);
    if (!data) return res.status(404).json({ success: false, message: 'Vehicle folder not found' });
    return res.json({ success: true, data });
  } catch (error) { return respondWithError(res, error); }
};

const create = async (req, res) => {
  try {
    const data = await vehicleFolderService.create(req.body);
    return res.status(201).json({ success: true, data });
  } catch (error) { return respondWithError(res, error); }
};

const update = async (req, res) => {
  try {
    const data = await vehicleFolderService.update(req.params.id, req.body);
    return res.json({ success: true, data });
  } catch (error) { return respondWithError(res, error); }
};

const remove = async (req, res) => {
  try {
    const result = await vehicleFolderService.remove(req.params.id, req.query.SelectcompanyId ?? req.query.company_id);
    return res.json(result);
  } catch (error) { return respondWithError(res, error); }
};

module.exports = { list, get, create, update, remove };
