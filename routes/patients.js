const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patients');
const validator = require('../middleware/patientValidator');
const {isAuthenticated} = require('../middleware/authenticate');

router.get('/', patientController.getAllPatients);

router.get('/:id', patientController.getPatientById);

router.post('/', isAuthenticated, validator.savePatient, patientController.createPatient);

router.put('/:id', isAuthenticated, validator.savePatient, patientController.updatePatient);

router.delete('/:id', isAuthenticated, patientController.deletePatient);

module.exports = router;