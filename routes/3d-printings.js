const express = require('express');
const router = express.Router();
const printingController = require('../controllers/3d-printings');
const validator = require('../middleware/3d-printingValidator');

router.get('/', printingController.getAll3dPrintings);

router.get('/:id', printingController.get3dPrintingById);

router.post('/', validator.save3dPrinting, printingController.insert3dPrinting);

router.put('/:id', validator.save3dPrinting, printingController.update3dPrinting);

router.delete('/:id', printingController.delete3dPrinting);

module.exports = router;