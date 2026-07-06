const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const { protect } = require('../middleware/auth');

router.get('/', jobController.getJobs);
router.get('/:id', jobController.getJobById);
router.post('/', protect, jobController.createJob);

module.exports = router;