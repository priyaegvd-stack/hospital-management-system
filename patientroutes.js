const express = require('express');
const router = express.Router();

const authmiddleware = require('../middleware/authmiddleware');
const { getDashboard, createPatient } = require('../controllers/patientcontrollers');

router.get('/dashboard', authmiddleware, getDashboard);
router.post('/', createPatient);

module.exports = router;