const express = require('express');
const c = require('./projects.controller');
const { protect } = require('../auth');
const cacheControl = require('../../shared/middleware/cacheControl');

const router = express.Router();

router.get('/', cacheControl(), c.getProjects);
router.get('/:id', cacheControl(), c.getProjectById);
router.post('/', protect, c.createProject);
router.put('/:id', protect, c.updateProject);
router.delete('/:id', protect, c.deleteProject);

module.exports = router;
