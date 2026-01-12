const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/api/health', (req, res) => {
    res.json({ message: "Yes am live" });
});

app.listen(port, () => {
    console.log(`Backend listening on port ${port}`);
});
