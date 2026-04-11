const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patients');
const validator = require('../middleware/patientValidator');

router.get('/', patientController.getAllPatients);

router.get('/:id', patientController.getPatientById);

router.post('/', validator.savePatient, patientController.createPatient);

router.put('/:id', validator.savePatient, patientController.updatePatient);

router.delete('/:id', patientController.deletePatient);

module.exports = router;