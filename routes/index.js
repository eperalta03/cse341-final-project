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

module.exports = router;