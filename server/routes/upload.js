const express = require('express');
const router = express.Router();
const upload = require('../middleware/multer');

// Handle image uploads (up to 10 files at once)
router.post('/upload', upload.array('images', 10), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No files uploaded'
            });
        }

        const fileInfo = req.files.map(file => ({
            filename: file.filename,
            originalname: file.originalname,
            size: file.size,
            path: `/uploads/${file.filename}`
        }));

        res.json({
            success: true,
            message: `Successfully uploaded ${req.files.length} file(s)`,
            files: fileInfo
        });

    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Error uploading files',
            error: error.message
        });
    }
});

module.exports = router;
