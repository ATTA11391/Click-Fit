const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Get list of all uploaded images
router.get('/images', (req, res) => {
    try {
        const uploadDir = path.join(__dirname, '../../uploads');

        // Check if directory exists
        if (!fs.existsSync(uploadDir)) {
            return res.json({
                success: true,
                count: 0,
                images: []
            });
        }

        const files = fs.readdirSync(uploadDir);
        const images = files
            .filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file))
            .map(file => ({
                filename: file,
                url: `/uploads/${file}`
            }));

        res.json({
            success: true,
            count: images.length,
            images: images
        });
    } catch (error) {
        console.error('Error reading images:', error);
        res.status(500).json({
            success: false,
            message: 'Error retrieving images',
            error: error.message
        });
    }
});

module.exports = router;
