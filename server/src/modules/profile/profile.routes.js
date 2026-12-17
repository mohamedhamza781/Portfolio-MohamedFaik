const express = require('express');
const { getProfile, upsertProfile, uploadResume } = require('./profile.controller');
const { protect } = require('../auth');
const { uploadResume: uploadResumeMiddleware } = require('../../shared/middleware/upload');
const cacheControl = require('../../shared/middleware/cacheControl');

const router = express.Router();

router.get('/', cacheControl(), getProfile);
router.put('/', protect, upsertProfile);
router.post('/resume', protect, uploadResumeMiddleware.single('resume'), uploadResume);

module.exports = router;
