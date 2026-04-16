const validator = require('../helpers/validate');

const save3dPrinting = (req, res, next) => {
    const validationRule = {
        model_name: 'required|string',
        material: 'required|string',
        print_time_hours: 'required|numeric',
        cost: 'required|numeric',
        layer_height: 'required|numeric',
        printer_used: 'required|string'
    };

    validator(req.body, validationRule, {}, (err, status) => {
        if(!status){
            res.status(412).send({
                success: false, 
                mesage: 'Validation failed',
                data: err, 
            });
        } else {
            next();
        }
    });
};

module.exports = {save3dPrinting};