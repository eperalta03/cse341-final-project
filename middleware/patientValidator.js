const validator = require('../helpers/validate');

const savePatient = (req, res, next) => {
    const validationRule = {
        firstName: 'require|string',
        lastName: 'require|string',
        age: 'require|numeric',
        weight: 'require|numeric',
        condition: 'require|string',
        assignedDoctor: 'require|string'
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