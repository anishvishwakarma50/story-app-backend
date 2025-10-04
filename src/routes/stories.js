// src/routes/stories.js
const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middlewares/auth');
const { listStories, getStory, createStory, updateStory, deleteStory } = require('../controllers/storyController');

router.get('/', listStories);
router.get('/:id', getStory);
router.post('/', authMiddleware, requireRole('WRITER'), createStory);
router.put('/:id', authMiddleware, requireRole('WRITER'), updateStory);
router.delete('/:id', authMiddleware, requireRole('WRITER'), deleteStory);

module.exports = router;