const passport = require('passport');

const router = require('express').Router();

router.use('/', require('./swagger'));

router.get('/', (req, res) => {
    //#swagger.tags=['Hello World']
    res.send('Hi World! This is my final project')
})

router.use('/patients', require('./patients'));

router.use('/artworks', require('./artworks'));

router.use('/3d-printings', require('./3d-printings'));

router.use('/movies', require('./movies'));

router.get('/login', passport.authenticate('github'), (req, res) => {});

router.get('/logout', function(req, res, next) {
    req.logout(function(err) {
        if(err) {
            return next(err);
        }
        res.redirect('/');
    });
});

module.exports = router;