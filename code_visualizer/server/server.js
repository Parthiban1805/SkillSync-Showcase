// server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');
const { tracePython } = require('./pythonTracer');

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// API to run code (Showcase Mode: Only Python Tracing supported)
app.post('/api/visualize', async (req, res) => {
    const { language, code, input } = req.body;

    if (!code) {
        return res.status(400).json({ success: false, error: 'Code cannot be empty.' });
    }

    if (language !== 'python') {
        return res.status(400).json({
            success: false,
            error: `Showcase Mode: Only Python visualization is supported locally. ${language} requires Docker execution.`
        });
    }

    try {
        const trace = await tracePython(code, input);
        return res.json({ success: true, trace });
    } catch (error) {
        console.error('[Python Tracer Error]:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Visualizer Server listening on port ${PORT}`);
    const tempDir = path.join(__dirname, 'temp_viz');
    fs.mkdir(tempDir, { recursive: true }).catch(err => console.error(`Could not create temp directory: ${tempDir}`, err));
});
