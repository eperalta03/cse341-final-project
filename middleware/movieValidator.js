const validator = require('../helpers/validate');

const saveMovie = (req, res, next) => {
    const validationRule = {
        title: 'required|string',
        director: 'required|string',
        release_year: 'required|numeric',
        genre: 'required|string',
        rating: 'required|numeric',
        duration_minutes: 'required|numeric'
    };
    validator(req.body, validationRule, {}, (err, status) => {
        if(!status) {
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

module.exports = {saveMovie};