const express = require('express');
const app = express();
const cors = require('cors');
const axios = require('axios');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('🎶 Indie Music Backend (Audius) is running');
});

// ✅ Trending Tracks
app.get('/audius/trending', async (req, res) => {
    try {
        const response = await axios.get('https://api.audius.co/v1/tracks/trending?limit=10');
        const tracks = response.data.data;

        // Add playable stream URL to each track
        const updatedTracks = tracks.map((track) => ({
            ...track,
            stream_url: `https://discoveryprovider.audius.co/v1/tracks/${track.id}/stream`,
        }));

        res.json(updatedTracks);
    } catch (err) {
        console.error('Audius trending error:', err.message);
        res.status(500).send('Failed to fetch trending tracks');
    }
});

// ✅ Search Tracks
app.get('/audius/search', async (req, res) => {
    const query = req.query.q;
    try {
        const response = await axios.get(`https://api.audius.co/v1/tracks/search?query=${query}&limit=10`);
        const tracks = response.data.data;

        // Add playable stream URL to each track
        const updatedTracks = tracks.map((track) => ({
            ...track,
            stream_url: `https://discoveryprovider.audius.co/v1/tracks/${track.id}/stream`,
        }));

        res.json(updatedTracks);
    } catch (err) {
        console.error('Audius search error:', err.message);
        res.status(500).send('Search failed');
    }
});

// ✅ Get Track by ID
app.get('/audius/track/:id', async (req, res) => {
    const trackId = req.params.id;
    try {
        const response = await axios.get(`https://api.audius.co/v1/tracks/${trackId}`);
        const track = response.data.data;

        // Add playable stream URL
        track.stream_url = `https://discoveryprovider.audius.co/v1/tracks/${trackId}/stream`;

        res.json(track);
    } catch (err) {
        console.error('Audius track error:', err.message);
        res.status(500).send('Track fetch failed');
    }
});

// ✅ Get Artist by ID
app.get('/audius/artist/:id', async (req, res) => {
    const artistId = req.params.id;
    try {
        const response = await axios.get(`https://api.audius.co/v1/users/${artistId}`);
        res.json(response.data.data);
    } catch (err) {
        console.error('Audius artist error:', err.message);
        res.status(500).send('Artist fetch failed');
    }
});

app.listen(5000, () => {
    console.log('✅ Audius backend running at http://localhost:5000');
});
