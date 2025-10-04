// src/routes/play.js
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/auth');
const { submitAttempt } = require('../controllers/playController');

router.post('/submit', authMiddleware, submitAttempt);

module.exports = router;