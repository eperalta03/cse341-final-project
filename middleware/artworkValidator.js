const validator = require('../helpers/validate');

const saveArtwork = (req, res, next) => {
    const validationRule = {
        title: 'require|string',
        artist: 'require|string',
        year: 'require|integer', 
        period: 'require|string',
        art_type: 'require|string',
        location: 'require|string'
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