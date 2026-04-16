const mongodb = require('../database/database');
const {ObjectId} = require('mongodb');

const getAll3dPrintings = async (req, res) => {
    //#swagger.tags=['3D printings']
    try {
        const result = await mongodb
            .getDatabase()
            .db()
            .collection('3d-printings')
            .find()
            .toArray();

        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json(err.message);
    }
};

const get3dPrintingById = async (req, res) => {
    //#swagger.tags=['3D printings']
    if(!ObjectId.isValid(req.params.id)){
        res.status(400).json('Must use a valid id to find a 3D printing')
    }

    const printingId = new ObjectId(req.params.id);

    try {
        const printing = await mongodb
            .getDatabase()
            .db()
            .collection('3d-printings')
            .findOne({_id: printingId});

        if(!printing){
            res.status(400).json('3D printing not found')
        }
        res.status(200).json(printing)
    } catch(err){
        console.error(err);
        res.status(500).json(err.message)
    }
};

const insert3dPrinting = async(req, res) => {
    //#swagger.tags=['3D printings']
    try{
        const printing = {  
            model_name: req.body.model_name,
            material: req.body.material,
            print_time_hours: req.body.print_time_hours,
            cost: req.body.cost,
            layer_height: req.body.layer_height,
            printer_used: req.body.printer_used
        };

        const result = await mongodb 
            .getDatabase()
            .db()
            .collection('3d-printings')
            .insertOne(printing);

        if(result.acknowledged){
            res.status(200).json('3D printing added succesfully')
        } else {
            res.status(500).json('Failed to add a new 3D printing')
        }
    } catch (err){
        console.error(err);
        res.status(500).json(err.message);
    }
};

const update3dPrinting = async(req, res) => {
    //#swagger.tags=['3D printings']
    if(!ObjectId.isValid(req.params.id)){
        res.status(400).json('Must use a valid id to update a 3D printing')
    };

    const printingId = new ObjectId(req.params.id);

    try {
        const printing = {
            model_name: req.body.model_name,
            material: req.body.material,
            print_time_hours: req.body.print_time_hours,
            cost: req.body.cost,
            layer_height: req.body.layer_height,
            printer_used: req.body.printer_used
        };

        const result = await mongodb
            .getDatabase()
            .db()
            .collection('3d-printings')
            .replaceOne({_id: printingId}, printing);

        if(result.modifiedCount > 0){
            res.status(200).json('3D printing updated succesfully')
        } else {
            res.stauts(500).json('Some error occurred while updating the 3D printing')
        }
    } catch(err){
        console.error(err);
        res.stauts(500).json(err.message);
    }
};

const delete3dPrinting = async (req, res) => {
    //#swagger.tags=['3D printings']
    if(!ObjectId.isValid(req.params.id)){
        res.status(400).json('Must use a valid id to delete a 3D printing')
    };

    const printingId = new ObjectId(req.params.id);

    try {
        const result = await mongodb
            .getDatabase()
            .db()
            .collection('3d-printings')
            .deleteOne({_id: printingId});

        if(result.deletedCount > 0){
            res.status(200).json('3D printing deleted succesfully')
        } else {
            res.status(500).json('Some error occurred while deleting the 3D printing')
        }
    } catch(err){
        console.error(err);
        res.status(500).json(err.message);
    }
};

module.exports = { getAll3dPrintings, get3dPrintingById, insert3dPrinting, update3dPrinting, delete3dPrinting};