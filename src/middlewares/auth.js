// src/middlewares/auth.js
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'No token provided' });

  const token = auth.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token format is invalid' });

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload; // { userId, role }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function requireRole(requiredRole) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated.' });

    // Grant access if user has the required role OR is an ADMIN
    if (req.user.role === requiredRole || req.user.role === 'ADMIN') {
      next();
    } else {
      res.status(403).json({ error: 'Forbidden. Insufficient privileges.' });
    }
  };
}

module.exports = { authMiddleware, requireRole };