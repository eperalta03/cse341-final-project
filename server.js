const express = require('express');
const bodyParser = require('body-parser');
const mongodb = require('./database/database');

const app = express();

const port = process.env.PORT || 4000;

app
    .use(bodyParser.json())
    .use('/', require('./routes'))
    .use((req, res, next) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader(
            'Access-Control-Allow-Headers',
            'Origin, X-Requested-With, Content-Type, Accept, Z-Key'
        );
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        next();
    });


const startServer = async() => {
    try {
        await mongodb.initDb();
        app.listen(port, () => {
            console.log(`Database is connected and server running on port ${port}`)
        });
    } catch (err) {
        console.error(err);
    }
};

startServer();

