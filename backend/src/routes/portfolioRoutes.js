const express = require('express');
const { getPortfolio } = require('../controllers/portfolioController');
const cacheControl = require('../middleware/cacheControl');

const router = express.Router();

router.get('/', cacheControl(), getPortfolio);

module.exports = router;
