const express = require('express');
const router = express.Router();
const { createSchedule, getCurrentOnCall } = require('../controllers/onCallController');

router.post('/', createSchedule);
router.get('/current/:serviceId', getCurrentOnCall);

module.exports = router;