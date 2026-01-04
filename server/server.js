const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const uploadRoutes = require('./routes/upload');
const imageRoutes = require('./routes/images');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS and parse request bodies
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files and uploads
app.use(express.static(path.join(__dirname, '..')));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../index.html'));
});

// API routes
app.use('/api', uploadRoutes);
app.use('/api', imageRoutes);

// Handle file upload errors
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                message: 'File size too large. Maximum size is 5MB'
            });
        }
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    if (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }

    next();
});

// Handle 404s
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════╗
║                                       ║
║      🏋️  CLICK FIT SERVER 🏋️          ║
║                                       ║
║  Server running on port ${PORT}        ║
║  http://localhost:${PORT}              ║
║                                       ║
║  Upload directory: uploads/           ║
║                                       ║
╚═══════════════════════════════════════╝
    `);
});

module.exports = app;
