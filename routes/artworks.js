const express = require('express');
const router = express.Router();
const artworkController = require('../controllers/artworks');
const validator = require('../middleware/artworkValidator');
const {isAuthenticated} = require('../middleware/authenticate');

router.get('/', artworkController.getAllArtworks);

router.get('/:id', artworkController.getArtworkById);

router.post('/', isAuthenticated, validator.saveArtwork, artworkController.insetNewArtwork);

router.put('/:id', isAuthenticated, validator.saveArtwork, artworkController.updateArtwork);

router.delete('/:id', isAuthenticated, artworkController.deleteArtwork);

module.exports = router;