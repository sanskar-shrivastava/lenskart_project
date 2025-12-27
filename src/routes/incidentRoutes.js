const express = require('express');
const router = express.Router();
const { 
  createIncident, 
  acknowledgeIncident, 
  resolveIncident,
  getAllIncidents 
} = require('../controllers/incidentController');

router.post('/', createIncident);
router.get('/', getAllIncidents);
router.post('/:id/acknowledge', acknowledgeIncident);
router.post('/:id/resolve', resolveIncident);

module.exports = router;