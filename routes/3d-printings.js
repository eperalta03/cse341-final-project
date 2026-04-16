const express = require('express');
const router = express.Router();
const printingController = require('../controllers/3d-printings');
const validator = require('../middleware/3d-printingValidator');
const {isAuthenticated} = require('../middleware/authenticate');

router.get('/', printingController.getAll3dPrintings);

router.get('/:id', printingController.get3dPrintingById);

router.post('/', isAuthenticated, validator.save3dPrinting, printingController.insert3dPrinting);

router.put('/:id', isAuthenticated, validator.save3dPrinting, printingController.update3dPrinting);

router.delete('/:id', isAuthenticated, printingController.delete3dPrinting);

module.exports = router;