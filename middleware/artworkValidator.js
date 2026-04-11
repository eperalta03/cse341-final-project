const validator = require('../helpers/validate');

const saveArtwork = (req, res, next) => {
    const validationRule = {
        title: 'required|string',
        artist: 'required|string',
        year: 'required|integer', 
        period: 'required|string',
        art_type: 'required|string',
        location: 'required|string'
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

module.exports = {saveArtwork}