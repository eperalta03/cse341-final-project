const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movies');
const validator = require('../middleware/movieValidator')
const {isAuthenticated} = require('../middleware/authenticate');

router.get('/', movieController.getAllMovies);

router.get('/:id', movieController.getMovieById);

router.post('/', isAuthenticated, validator.saveMovie, movieController.insertMovie);

router.put('/:id', isAuthenticated, validator.saveMovie, movieController.updateMovie);

router.delete('/:id', isAuthenticated, movieController.deleteMovie);

module.exports = router;