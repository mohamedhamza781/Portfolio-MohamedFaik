const express = require('express');
const { uploadImage } = require('./uploads.controller');
const { protect } = require('../auth');
const { uploadImage: uploadImageMiddleware } = require('../../shared/middleware/upload');

const router = express.Router();

router.post('/image', protect, uploadImageMiddleware.single('image'), uploadImage);

module.exports = router;
