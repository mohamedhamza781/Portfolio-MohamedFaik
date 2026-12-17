const express = require('express');
const { getPortfolio } = require('./portfolio.controller');
const cacheControl = require('../../shared/middleware/cacheControl');

const router = express.Router();

router.get('/', cacheControl(), getPortfolio);

module.exports = router;
