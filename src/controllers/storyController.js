// src/controllers/storyController.js
const prisma = require('../prismaClient');

exports.listStories = async (req, res) => {
  try {
    const stories = await prisma.story.findMany({
      where: { published: true },
      select: { id: true, title: true, imageUrl: true, category: true, createdAt: true, author: { select: { name: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(stories);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching stories' });
  }
};

exports.getStory = async (req, res) => {
  try {
    const { id } = req.params;
    const story = await prisma.story.findUnique({ 
      where: { id, published: true },
      include: { author: { select: { name: true, id: true } } }
    });

    if (!story) return res.status(404).json({ error: 'Story not found or not published' });

    // IMPORTANT: Exclude correctAnswers
    const publicStory = {
      id: story.id,
      title: story.title,
      text: story.text,
      imageUrl: story.imageUrl,
      category: story.category,
      author: story.author,
    };
    res.json(publicStory);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching story' });
  }
};

exports.createStory = async (req, res) => {
  try {
    const { title, text, imageUrl, category, correctAnswers } = req.body;
    
    if (!title || !text || !correctAnswers || typeof correctAnswers !== 'object') {
        return res.status(400).json({ error: 'Title, text, and correctAnswers object are required.' });
    }

    const story = await prisma.story.create({
      data: {
        title, text, imageUrl, category,
        correctAnswers: correctAnswers, 
        authorId: req.user.userId,
        published: false,
      }
    });
    res.status(201).json(story);
  } catch (err) {
    res.status(500).json({ error: 'Server error creating story' });
  }
};

exports.updateStory = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const existingStory = await prisma.story.findUnique({ where: { id } });
    if (!existingStory) return res.status(404).json({ error: 'Story not found.' });

    // Auth check
    if (existingStory.authorId !== req.user.userId && req.user.role !== 'ADMIN') {
        return res.status(403).json({ error: 'Forbidden. Not authorized to edit.' });
    }

    // Prevent non-admins from self-publishing
    if (updates.published !== undefined && req.user.role !== 'ADMIN') {
        delete updates.published; 
    }

    const story = await prisma.story.update({ 
      where: { id }, 
      data: updates 
    });
    res.json(story);
  } catch (err) {
    res.status(500).json({ error: 'Server error updating story' });
  }
};

exports.deleteStory = async (req, res) => {
    try {
        const { id } = req.params;
        const existingStory = await prisma.story.findUnique({ where: { id } });

        if (!existingStory) return res.status(404).json({ error: 'Story not found.' });
        
        // Auth check
        if (existingStory.authorId !== req.user.userId && req.user.role !== 'ADMIN') {
            return res.status(403).json({ error: 'Forbidden. Not authorized to delete.' });
        }

        await prisma.story.delete({ where: { id } });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Server error deleting story' });
    }
};