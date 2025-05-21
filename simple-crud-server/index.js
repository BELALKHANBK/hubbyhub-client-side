require('dotenv').config();
const Uri = process.env.MONGODB_URI;

const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB
const uri = process.env.MONGODB_URI;
const client = new MongoClient(Uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

async function run() {
    try {
        const database = client.db("hobbyhub");
        const groupsCollection = database.collection("groups");

        // POST: Create Group
        app.post('/groups', async(req, res) => {
            const newGroup = req.body;
            const result = await groupsCollection.insertOne(newGroup);
            res.send(result);
        });

        // GET: All Groups
        app.get('/groups', async(req, res) => {
            const result = await groupsCollection.find().toArray();
            res.send(result);
        });

        console.log("🚀 MongoDB connected and routes are working.");
    } catch (err) {
        console.error("❌ MongoDB connection failed:", err);
    }
}

run();

// Root route
app.get('/', (req, res) => {
    res.send('HobbyHub Server is Running!');
});

// Start Server
app.listen(port, () => {
    console.log(`✅ Server is running on http://localhost:${port}`);
});