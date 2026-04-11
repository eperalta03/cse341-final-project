const validator = require('../helpers/validate');

const savePatient = (req, res, next) => {
    const validationRule = {
        firstName: 'required|string',
        lastName: 'required|string',
        age: 'required|numeric',
        weight: 'required|numeric',
        condition: 'required|string',
        assignedDoctor: 'required|string'
    };
    validator(req.body, validationRule, {}, (err, status) => {
        if(!status){
            res.status(412).send({
                success: false,
                message: 'Validation failed',
                data: err,
            });
        } else {
            next();
        }
    });
};

module.exports = {savePatient}