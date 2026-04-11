const express = require('express');
const router = express.Router();
const artworkController = require('../controllers/artworks');
const validator = require('../middleware/artworkValidator');

router.get('/', artworkController.getAllArtworks);

router.get('/:id', artworkController.getArtworkById);

router.post('/', validator.saveArtwork, artworkController.insetNewArtwork);

router.put('/:id', validator.saveArtwork, artworkController.updateArtwork);

router.delete('/:id', artworkController.deleteArtwork);

module.exports = router;