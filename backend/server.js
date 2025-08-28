const express = require('express');
const { MongoClient } = require('mongodb');
const bodyparser=require('body-parser')
const dotenv = require('dotenv');

dotenv.config()

    ;
// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);


// Database Name
const dbName = 'pass-op';
const app = express();
const PORT = 3000
app.use(bodyparser.json())
client.connect();

//Get all the passwords
app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('documents');
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
});

//save a password
app.post('/', async (req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('documents');
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
});

//Delete a password





app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
