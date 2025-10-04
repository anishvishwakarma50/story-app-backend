// src/controllers/playController.js
const prisma = require('../prismaClient');

exports.submitAttempt = async (req, res) => {
  try {
    const { storyId, userAnswers } = req.body;
    const userId = req.user.userId;

    if (!storyId || !userAnswers || typeof userAnswers !== 'object') {
        return res.status(400).json({ error: 'storyId and userAnswers object are required.' });
    }

    const story = await prisma.story.findUnique({ where: { id: storyId } });
    if (!story) return res.status(404).json({ error: 'Story not found' });
    if (!story.published) return res.status(403).json({ error: 'Story is not published yet' });

    const correct = story.correctAnswers;
    let score = 0;
    const details = {};

    for (const key of Object.keys(correct)) {
      const correctType = String(correct[key]).trim().toLowerCase();
      const userType = String(userAnswers[key] || '').trim().toLowerCase();
      
      const isCorrect = userType === correctType;
      
      details[key] = { 
        correct: correct[key], 
        userAnswer: userAnswers[key] || null, 
        isCorrect 
      };
      
      if (isCorrect) score += 1;
    }

    const attempt = await prisma.attempt.create({
      data: { userId, storyId, userAnswers, score }
    });

    await prisma.user.update({
      where: { id: userId },
      data: { totalPoints: { increment: score } } // Atomic update
    });

    res.json({ 
      attemptId: attempt.id, 
      score, 
      totalPossible: Object.keys(correct).length, 
      details 
    });
  } catch (err) {
    console.error("Submit attempt error:", err);
    res.status(500).json({ error: 'Server error' });
  }
};