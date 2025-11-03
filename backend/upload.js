const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
require('dotenv').config();

async function uploadTrack() {
    const form = new FormData();
    form.append('track[title]', 'My Indie Song');
    form.append('track[asset_data]', fs.createReadStream('./song.mp3')); // Make sure this file exists

    try {
        const response = await axios.post(
            `https://api.soundcloud.com/tracks?oauth_token=${process.env.SOUNDCLOUD_ACCESS_TOKEN}`,
            form,
            { headers: form.getHeaders() }
        );

        console.log('✅ Uploaded:', response.data.permalink_url);
    } catch (err) {
        if (err.response) {
            console.error('❌ Upload failed:', err.response.status, err.response.data);
        } else {
            console.error('❌ Upload failed:', err.message);
        }
    }
}

uploadTrack();
