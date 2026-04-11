const mongodb = require('../database/database');
const {ObjectId} = require('mongodb');

const getAllArtworks = async (req, res) => {
    //#swagger.tags=['Artworks']
    try{
        const result = await mongodb
            .getDatabase()
            .db()
            .collection('artworks')
            .find()
            .toArray();

        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(result);
    } catch (err){
        console.error(err);
        res.status(500).json(err.message);
    }
};

const getArtworkById = async (req, res) => {
    //#swagger.tags=['Artworks']
    if(!ObjectId.isValid(req.params.id)){
        res.status(400).json('Must use a valid artwork id to find an artwork')
    };

    const artworkId = new ObjectId(req.params.id);

    try{
        const artwork = await mongodb  
            .getDatabase()
            .db()
            .collection('artworks')
            .findOne({_id: artworkId});

        if(!artwork){
            res.status(400).json('Artwork not found')
        } 
        res.status(200).json(artwork)
    } catch(err) {
        console.error(err);
        res.status(500).json(err.message)
    }
};

const insetNewArtwork = async (req, res) => {
    //#swagger.tags=['Artworks']
    try {
        const artwork = {
            title: req.body.title,
            artist: req.body.artist,
            year: req.body.year,
            period: req.body.period,
            art_type: req.body.art_type,
            location: req.body.location
        };

        const result = await mongodb
            .getDatabase()
            .db()
            .collection('artworks')
            .insertOne(artwork);

        if(result.acknowledged){
            res.status(200).json('Artwork created succesfully')
        } else {
            res.status(500).json('Failed to create a new artwork')
        }
    } catch(err){
        console.error(err);
        res.status(500).json(err.message);
    }
};

const updateArtwork = async (req, res) => {
    //#swagger.tags=['Artworks']
    if(!ObjectId.isValid(req.params.id)){
        res.status(400).json('Must use a valid artwork id to update one')
    };

    const artworkId = new ObjectId(req.params.id);

    try {
        const artwork = {
            title: req.body.title,
            artist: req.body.artist,
            year: req.body.year,
            period: req.body.period,
            art_type: req.body.art_type,
            location: req.body.location
        }

        const result = await mongodb
            .getDatabase()
            .db()
            .collection('artworks')
            .replaceOne({_id: artworkId}, artwork);

        if(result.modifiedCount > 0){
            res.status(200).json('Artwork updated succesfully')
        } else {
            res.status(500).json('Some error occurred while updating the artwork')
        }
    } catch(err) {
        console.error(err);
        res.status(500).json(err.message);
    }
};

const deleteArtwork = async (req, res) => {
    //#swagger.tags=['Artworks']
    if(!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid artwork id to delete an artwork')
    };

    const artworkId = new ObjectId(req.params.id);

    try {
        const result = await mongodb
            .getDatabase()
            .db()
            .collection('artworks')
            .deleteOne({_id: artworkId});

        if(result.deletedCount > 0) {
            res.status(200).json('Artwork deleted succesfully');
        } else {
            res.status(500).json('Something went wrong while deleting the patient')
        }
    } catch (err){
        console.error(err);
        res.status(500).json(err.message)
    }
};

module.exports = {getAllArtworks, getArtworkById, insetNewArtwork, updateArtwork, deleteArtwork};