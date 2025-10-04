// src/controllers/leaderboardController.js
const prisma = require('../prismaClient');

exports.getLeaderboard = async (req, res) => {
  try {
    const top = await prisma.user.findMany({
      orderBy: { totalPoints: 'desc' },
      select: { id: true, name: true, totalPoints: true },
      take: 20
    });
    res.json(top);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching leaderboard' });
  }
};