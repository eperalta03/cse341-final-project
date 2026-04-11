const router = require('express').Router();

router.get('/', (req, res) => {
    res.send('Hi World! This is my final project')
})

router.use('/patients', require('./patients'));

router.use('/artworks', require('./artworks'));

module.exports = router;