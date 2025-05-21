require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

async function run() {
    try {
        await client.connect();
        const database = client.db("hobbyhub");
        const groupsCollection = database.collection("groups");

        //  Create group
        app.post('/groups', async(req, res) => {
            const newGroup = req.body;
            const result = await groupsCollection.insertOne(newGroup);
            res.send(result);
        });

        //  Get all groups
        app.get('/groups', async(req, res) => {
            const result = await groupsCollection.find().toArray();
            res.send(result);
        });

        //  Get single group by ID
        app.get('/groups/:id', async(req, res) => {
            const { id } = req.params;
            try {
                const group = await groupsCollection.findOne({ _id: new ObjectId(id) });
                if (!group) {
                    return res.status(404).json({ error: 'Group not found' });
                }
                res.send(group);
            } catch (error) {
                res.status(500).json({ error: 'Failed to fetch group' });
            }
        });

        //  Delete group by ID
        app.delete('/groups/:id', async(req, res) => {
            const { id } = req.params;
            try {
                const result = await groupsCollection.deleteOne({ _id: new ObjectId(id) });
                res.send(result);
            } catch (error) {
                res.status(500).json({ error: 'Failed to delete group' });
            }
        });

        //  Update group by ID
        app.put('/groups/:id', async(req, res) => {
            const { id } = req.params;
            const updatedGroup = req.body;

            try {
                const result = await groupsCollection.updateOne({ _id: new ObjectId(id) }, // ID ঠিক আছে তো?
                    { $set: updatedGroup }
                );
                res.send(result);
            } catch (error) {
                console.error("Error updating group:", error.message);
                res.status(500).json({ error: "Update failed" });
            }
        });



        console.log(" MongoDB connected and routes are working.");
    } catch (err) {
        console.error(" MongoDB connection failed:", err);
    }
}

run();

// Root route
app.get('/', (req, res) => {
    res.send('HobbyHub Server is Running!');
});

// Start Server
app.listen(port, () => {
    console.log(` Server is running on http://localhost:${port}`);
});