const express = require('express');
const { getSettings, upsertSettings } = require('./settings.controller');
const { protect } = require('../auth');
const cacheControl = require('../../shared/middleware/cacheControl');

const router = express.Router();

router.get('/', cacheControl(), getSettings);
router.put('/', protect, upsertSettings);

module.exports = router;
