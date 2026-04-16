const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movies');
const validator = require('../middleware/movieValidator')

router.get('/', movieController.getAllMovies);

router.get('/:id', movieController.getMovieById);

router.post('/', validator.saveMovie, movieController.insertMovie);

router.put('/:id', validator.saveMovie, movieController.updateMovie);

router.delete('/:id', movieController.deleteMovie);

module.exports = router;