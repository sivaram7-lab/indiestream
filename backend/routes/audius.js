const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/trending', async (req, res) => {
    const response = await axios.get('https://api.audius.co/v1/tracks/trending?app_name=indiestream');
    res.json(response.data.data);
});

router.get('/search', async (req, res) => {
    const q = req.query.q;
    const response = await axios.get(`https://api.audius.co/v1/tracks/search?query=${q}&app_name=indiestream`);
    res.json(response.data.data);
});

module.exports = router;
