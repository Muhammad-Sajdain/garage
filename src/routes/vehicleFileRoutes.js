'use strict';

const express = require('express');
const multer = require('multer');
const controller = require('../controllers/vehicleFileController');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } });
router.get('/', controller.list);
router.post('/upload', upload.single('document'), controller.upload);
router.post('/', controller.create);
router.get('/:id/download', controller.download);
router.get('/:id', controller.get);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
