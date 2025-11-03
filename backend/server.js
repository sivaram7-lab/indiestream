const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const audiusRoutes = require('./routes/audius');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/audius', audiusRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(5050, () => console.log('Server running on port 5050'));
    })
    .catch(err => console.error('MongoDB error:', err));

