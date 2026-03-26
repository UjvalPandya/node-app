const express = require('express');
const app = express();
const db = require('./db');

app.get('/', (req, res) => {
    res.send('<h1>Node.js App is Running 🚀</h1>');
});

app.get('/users', async (req, res) => {
    const [rows] = await db.query("SELECT * FROM users");
    res.json(rows);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
