const mongodb = require('../database/database');
const {ObjectId} = require('mongodb');

const getAllPatients = async (req, res) => {
    //#swagger.tags=['Patients']
    try {
        const result = await mongodb
            .getDatabase()
            .db()
            .collection('patients')
            .find()
            .toArray();

        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
};

const getPatientById = async (req, res) => {
    //#swagger.tags=['Patients']
    if(!ObjectId.isValid(req.params.id)){
        res.status(400).json('Must be a valid patient id to find a patient')
    }

    const patientId = new ObjectId(req.params.id);

    try {
        const patient = await mongodb
            .getDatabase()
            .db()
            .collection('patients')
            .findOne({_id: patientId});
        
        if(!patient){
            return res.status(400).json('Patient not found')
        }
        res.status(200).json(patient);
    } catch (err){
        console.error(err)
        res.status(500).json(err.message)
    }
};

const createPatient = async (req, res) => {
    //#swagger.tags=['Patients']
    try {
        const patient = {
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            age: req.body.age,
            weight: req.body.weight,
            height: req.body.height,
            condition: req.body.condition,
            assignedDoctor: req.body.assignedDoctor
        };

        const result = await mongodb
            .getDatabase()
            .db()
            .collection('patients')
            .insertOne(patient);
        
        if(result.acknowledged) {
            res.status(200).json('Patient created succesfully')
        } else {
            res.status(500).json('Failed to create a new patient')
        }
    } catch (err) {
        console.error(err);
        res.status(500).json(err.message);
    }
};

const updatePatient = async (req, res) => {
    //#swagger.tags=['Patients']
    if(!ObjectId.isValid(req.params.id)){
        return res.status(400).json('Must be a valid id patient to update a patient')
    }

    const patientId = new ObjectId(req.params.id);

    try {
        const patient = {
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            age: req.body.age,
            weight: req.body.weight,
            height: req.body.height,
            condition: req.body.condition,
            assignedDoctor: req.body.assignedDoctor
        };

        const result = await mongodb
            .getDatabase()
            .db()
            .collection('patients')
            .replaceOne({_id: patientId}, patient);

        if (result.modifiedCount > 0) {
            res.status(200).json('Patient updated succesfully')
        } else {
            res.status(500).json('Some error occurred while updating the patient.')
        }
    } catch (err) {
        console.error(err);
        res.status(500).json(err.message);
    }
};

const deletePatient = async (req, res) => {
    //#swagger.tags=['Patients']
    if(!ObjectId.isValid(req.params.id)){
        return res.status(400).json('Must use a valid id patient to delete a patient')
    }

    const patientId = new ObjectId(req.params.id);

    try {
        const result = await mongodb
            .getDatabase()
            .db()
            .collection('patients')
            .deleteOne({_id: patientId});

        if (result.deletedCount > 0) {
            res.status(200).json('Patient deleted succesfully')
        } else {
            res.status(500).json('Some error ocurred while deleting the patient')
        }
    } catch (err) {
        console.error(err);
        res.status(500).json(err.message)
    }
};

module.exports = {getAllPatients, getPatientById, createPatient, updatePatient, deletePatient};