const mongodb = require('../database/database');
const {ObjectId} = require('mongodb');

const getAllMovies = async (req, res) => {
    //#swagger.tags=['Movies']
    try {
        const movies = await mongodb
            .getDatabase()
            .db()
            .collection('movies')
            .find()
            .toArray();

        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(movies);
    } catch (err) {
        console.error(err);
        res.status(500).json(err.message);
    }
};

const getMovieById = async (req, res) => {
    //#swagger.tags=['Movies']
    if(!ObjectId.isValid(req.params.id)){
        res.status(400).json('Must use a valid movie id')
    };

    const movieId = new ObjectId(req.params.id);

    try {
        const movie = await mongodb
            .getDatabase()
            .db()
            .collection('movies')
            .findOne({_id: movieId});

        if(movie){
            res.status(200).json(movie);
        } else {
            res.status(500).json('Movie not found');
        }
    } catch (err) {
        console.error(err);
        res.status(500).json(err.message);
    }
};

const insertMovie = async (req, res) => {
    //#swagger.tags=['Movies']
    try {
        const movie = {
            title: req.body.title,
            director: req.body.director,
            release_year: req.body.release_year,
            genre: req.body.genre,
            rating: req.body.rating,
            duration_minutes: req.body.duration_minutes
        };

        const result = await mongodb
            .getDatabase()
            .db()
            .collection('movies')
            .insertOne(movie);

        if(result.acknowledged) {
            res.status(200).json('Movie added succesfully');
        } else {
            res.status(500).json('Failed to add a new movie');
        }
    } catch(err){
        console.error(err);
        res.status(500).json(err.message);
    }
};

const updateMovie = async (req, res) => {
    //#swagger.tags=['Movies']
    if(!ObjectId.isValid(req.params.id)){
        res.status(400).json('Must use a valid movie id')
    };

    const movieId = new ObjectId(req.params.id);

    try {
        const movie = {
            title: req.body.title,
            director: req.body.director,
            release_year: req.body.release_year,
            genre: req.body.genre,
            rating: req.body.rating,
            duration_minutes: req.body.duration_minutes
        };

        const result = await mongodb
            .getDatabase()
            .db()
            .collection('movies')
            .replaceOne({_id: movieId}, movie);

        if(result.modifiedCount > 0){
            res.status(200).json('Movie updated succesfully');
        } else {
            res.status(500).json('Some error occurred while updating the movie');
        }
    } catch(err){
        console.error(err);
        res.status(500).json(err.message);
    }
};

const deleteMovie = async (req, res) => {
    //#swagger.tags=['Movies']
    if(!ObjectId.isValid(req.params.id)){
        res.status(400).json('Must use a valid movie id')
    }

    const movieId = new ObjectId(req.params.id);

    try {
        const result = await mongodb
            .getDatabase()
            .db()
            .collection('movies')
            .deleteOne({_id: movieId});

        if(result.deletedCount > 0){
            res.status(200).json('Movie deleted succesfully');
        } else {
            res.status(500).json('Some error occur while deleting the movie');
        }
    } catch(err){
        console.error(err);
        res.status(500).json(err.message);
    }
};

module.exports = {getAllMovies, getMovieById, insertMovie, updateMovie, deleteMovie};