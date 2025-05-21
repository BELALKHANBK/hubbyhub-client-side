require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB setup
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

async function run() {
    try {
        await client.connect();
        const database = client.db("hobbyhub");
        const groupsCollection = database.collection("groups");

        // ✅ Create Group
        app.post('/groups', async(req, res) => {
            const newGroup = req.body;
            const result = await groupsCollection.insertOne(newGroup);
            res.send(result);
        });

        // ✅ Get All Groups or MyGroups by userEmail
        app.get('/groups', async(req, res) => {
            const { userEmail } = req.query;
            const query = userEmail ? { userEmail } : {};
            const result = await groupsCollection.find(query).toArray();
            res.send(result);
        });

        // ✅ Get Single Group by ID (for Update form)
        app.get('/groups/:id', async(req, res) => {
            const { id } = req.params;
            const result = await groupsCollection.findOne({ _id: new ObjectId(id) });
            res.send(result);
        });

        // ✅ Update Group by ID
        app.put('/groups/:id', async(req, res) => {
            const { id } = req.params;
            const updatedGroup = req.body;
            const result = await groupsCollection.updateOne({ _id: new ObjectId(id) }, { $set: updatedGroup });
            res.send(result);
        });

        // ✅ Delete Group by ID
        app.delete('/groups/:id', async(req, res) => {
            const { id } = req.params;
            const result = await groupsCollection.deleteOne({ _id: new ObjectId(id) });
            res.send(result);
        });

        console.log("🚀 MongoDB connected and routes are working.");
    } catch (err) {
        console.error("❌ MongoDB connection failed:", err);
    }
}

run();

app.get('/', (req, res) => {
    res.send('HobbyHub Server is Running!');
});

app.listen(port, () => {
    console.log(`✅ Server is running on http://localhost:${port}`);
});