// src/routes/uploads.js
const express = require('express');
const multer = require('multer');
const router = express.Router();

// Saves file to the 'uploads/' directory
const upload = multer({ dest: 'uploads/' }); 

router.post('/image', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded.' });
  }
  
  // Construct the public URL 
  const BASE_URL = process.env.BASE_URL;
  const url = `${BASE_URL}/${req.file.path}`; 
  
  res.json({ url });
});

module.exports = router;