const express = require('express');
const router = express.Router();
const learningController = require('../controllers/learningController');
const { protect } = require('../middleware/auth');

router.get('/', protect, learningController.getLearningContent);

module.exports = router;